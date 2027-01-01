---
title: "WatDFS Deepdive"
date: "2026-04-21"
summary: "A C++ distributed file system using FUSE and RPCs."
pin: false
category: "Technical"
---

# Introduction

WatDFS (Waterloo Distributed File System) is a high-performance, client-server system that allows users to access and modify files over a network as if they were stored on a local disk. Built using C++ and RPC (Remote Procedure Calls), the project focuses on the core challenges of distributed computing: latency, synchronization, and cache coherence.

# Key Technical Features

  * **Location Transparency:** Implemented a FUSE-based (Filesystem in Userspace) client that intercepts standard Linux system calls (`open`, `read`, `write`) and redirects them to a remote server.
  * **Cache Consistency Protocol:** Utilized a Mutual Exclusion and Validation strategy to ensure that multiple clients can interact with the same files without data corruption.
  * **Remote Procedure Calls (RPC):** Designed a robust communication layer to handle file transfers and metadata synchronization between the client and server.
  * **Error Handling:** Built-in resilience to handle network timeouts and server-side failures, ensuring file integrity remains intact.

# Design Choices & Implementation of Key Features

## Introduction to the Upload-Download Model

  * P1 implements a remote-access model where every single system call is forwarded over the network.
  * P2 implements an upload-download model:
      * Fundamentally, we maintain a local cache.
      * Files are copied from the server to the client, where all operations are done.
      * To keep the distributed files in sync, we have mutual exclusion for writes and a timeout-based caching scheme.

## Initialization and State Management

  * Upon calling `watdfs_cli_init`, the client allocates a global state structure that persists for the entire life of the file system.
  * It stores `path_to_cache`, which is the local directory where downloaded files are stored.
  * It stores `cache_interval`, which is the maximum time after which a local copy is considered stale and needs to be refreshed.
  * It contains the global mutex used to protect the `open_files` map from concurrent access by multiple threads.
  * The `open_files` map contains all the files currently in the local cache.

<!-- end list -->

``` cpp
struct open_file_info {
    int local_fd;        // File descriptor for the local /tmp copy
    int flags;           // The flags (O_RDONLY, O_WRONLY, etc.)
    time_t tc;           // The time the cache entry was last validated
    time_t t_client;     // The last modified time recorded by the client
    bool release_pending; // Used to handle asynchronous close races
};

```

  * The initialization phase also handles setting up the RPC calls.

## Helper Functions for Atomic Transfers

To satisfy the requirement that file transfers must be atomic, we have two helper functions—`transfer_from_server()` and `transfer_to_server()`—that use locks and chunked RPC calls.

To ensure atomicity, there are two dedicated RPC calls: `Lock(path, mode)` and `Unlock(path, mode)` on the server. These interact with the provided `rw_lock_t` structures to manage concurrent access across the distributed system. On the server, these RPCs are handled by `watdfs_lock` and `watdfs_unlock`, which manage a thread-synchronized mapping of file paths to `rw_lock_t` structures.

### `transfer_from_server()` - Downloads

  * Responsible for pulling a file from the server into the local `/tmp` cache directory.
  * Acquires a Read lock via a local RPC to allow multiple clients to download simultaneously while blocking writers mid-transfer.
  * The client calls `getattr` on the server to fetch the file size and mode.
  * Uses chunked RPC calls in a loop to read data.
  * Each chunk is written to the local disk using `pwrite`, satisfying the requirement that the local copy is stored on disk and not only in memory.

### `transfer_to_server()` - Uploads

  * Pushes local edits back to the 'primary' file on the server.
  * Acquires a Write lock (an exclusive lock), ensuring strict atomicity by allowing only one client to read or write during the upload.
  * If the file was created locally and does not exist on the server yet, calls `mknod` on the server before transferring data.
  * Performs a `utimensat` call after completion to set the server's modification time to match the client's local modification time.

## Cache Invalidation and Consistency

WatDFS uses a **Lazy Invalidation** approach. Instead of the server pushing updates to clients, the client polls the server once its local copy becomes stale, eliminating the need for the server to track every client's state.

### Invalidation Flow on Client:

1.  **Check 1:** $T - T_C < t$
      * $T$: Current time
      * $T_C$: Timestamp of the last validation on the client
      * $t$: Cache interval after which a file is considered stale
      * *If true:* File is valid; no RPC call is made.
2.  **Check 2 (if Check 1 fails):** Fetch $T_{\text{server}}$ via `getattr` RPC and check $T_{\text{client}} == T_{\text{server}}$.
      * $T_{\text{server}}$: Server modification time
      * $T_{\text{client}}$: Client modification time
      * If true: No changes were made; continue using the local copy and update $T_C = T$.
3.  **If Check 2 fails:** File is stale. Call `transfer_from_server` to fetch the latest copy and reset $T_C$ and $T_{\text{client}}$.

### Files in Write Mode:

  * After a `write` or `truncate` operation, the client performs the same validation check.
  * If stale, local changes are pushed to the server using `transfer_to_server`.
  * Guarantees the primary copy on the server is never more than $t$ seconds behind.
  * Forcing `transfer_to_server` during the `release` call guarantees that any subsequent open by another client retrieves the most recently closed version.

# Mutual Exclusion

## Global Write Exclusion

  * While multiple clients can open a file for reading simultaneously, only one client can open a file for writing at any given time.
  * When `watdfs_cli_open` is called with write flags, the client must execute `rpc_register_writer`.
  * If a file is already owned by another writer, the server returns `-EACCES`.
  * The permit is returned via `rpc_unregister_writer` during `release` after the final transfer completes.

## Client-Side Exclusion

  * Protects local cache from corruption by internal application threads.
  * Tracks active files using the `open_files` map.
  * If a file is already in the local map during `open`, returns `-EMFILE`.
  * **Precedence:** The `-EMFILE` check (client-side) takes precedence over the `-EACCES` check (server-side).

## Handling Race Conditions During Async Releases

  * Uses a `release_pending` boolean flag to mark files undergoing close/upload.
  * If an open call detects `release_pending = true`, it returns `-EMFILE`, forcing the application to retry until cleanup completes.

# Brief Life-Cycle for Files

1.  **Opening Phase**
    
      * Check if the file is open locally or has `release_pending = true`. If so, return `-EMFILE`.
      * If opening for write, call `rpc_register_writer` (returns `-EACCES` if another client is writing).
      * Call `transfer_from_server` to pull the primary copy to the local cache.
      * Initialize $T_C$ and $T_{\text{client}}$.

2.  **Operations Phase**
    
      * Perform all `read`, `write`, and `truncate` operations directly on the cached file using `fi->fh`.
      * **Read mode:** Check $(T - T_C) < t$ or $T_{\text{client}} == T_{\text{server}}$. Re-download if stale.
      * **Write mode:** Perform checks post-write/truncate; push to server if stale.

3.  **Closing Phase**
    
      * Set `release_pending = true` to block new open requests.
      * If in write mode, run `transfer_to_server`.
      * Call `rpc_unregister_writer`.
      * Close the local file descriptor and erase the map entry (physical file remains cached for reuse).

# Implementation of Functionalities

All core requirements are implemented:

  * Upload-Download Model
  * Mutual Exclusion
  * Cache Invalidation
  * Atomic Transfers

# Error Codes

| Error Code    | Description                                                                                                                                              |
| :------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`-EMFILE`** | Returned when attempting to open an already locally open file, during an active async release (`release_pending = true`), or if too many files are open. |
| **`-EACCES`** | Returned when requesting write access to a file currently being written to by another client.                                                            |
| **`-EIO`**    | Returned if an internal RPC call fails unexpectedly or a chunked transfer is interrupted mid-loop.                                                       |

# Testing

## Mutual Exclusion

1.  Client A opened a file in write mode and kept the file descriptor open (`exec 3<>`).
2.  Client B attempted to write to the same file.
3.  **Result:** Server denied Client B with `-EACCES`, confirming that `register_writer` prevents concurrent write permits.
4.  Client A closed the file.
5.  Client B was then able to write successfully.

## Cache Invalidation

1.  Client A accessed a file to populate its local cache and set the validation timestamp.
2.  The file was manually modified on the server.
3.  Client A re-accessed the file immediately and was served the cached data because `cache_interval` had not elapsed.
4.  After `cache_interval` elapsed, Client A performed a `getattr` RPC, detected the server change, and refreshed its cache.

# Notice regarding Source Code access

To maintain compliance with the University of Waterloo's Policy 71 (Academic Integrity), the source code for this distributed file system is hosted in a private repository.

  * If you are a recruiter or an engineering manager and would like to review the implementation details, please contact me at **yhbarve@uwaterloo.ca** or [LinkedIn](https://www.linkedin.com/in/yhbarve) to request access.