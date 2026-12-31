import React from 'react'
import Link from 'next/link';

function Navbar() {
  return (
    <div className="fixed top-12 right-0 left-0 z-50 bg-white/50 backdrop-blur-sm mx-auto max-w-xl w-full border-b border-gray-200">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-2">
          <Link href="/">
            <div className="">Yash Barve</div>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/">
            <div className="">Writings</div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Navbar;