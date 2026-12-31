import type { ComponentProps } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import katex from "katex";

function renderMath(expression: string, displayMode: boolean) {
  return katex.renderToString(expression.replace(/\n$/, ""), {
    displayMode,
    throwOnError: false,
    strict: "ignore",
  });
}

function hasClass(className: string | undefined, value: string) {
  return className?.split(/\s+/).includes(value) ?? false;
}

export default function Markdown({ content }: { content: string }) {
  return (
    <div>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        components={{
          h1: ({ children }) => (
            <h1 className="mt-10 mb-3 text-base font-semibold tracking-tight text-primary">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-10 mb-3 font-semibold tracking-tight text-primary">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-8 mb-2 font-semibold tracking-tight text-secondary">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="mb-5">{children}</p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-primary">{children}</strong>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-primary underline decoration-transparent decoration-[0.5px] underline-offset-[3px] transition-[text-decoration-color] duration-500 ease-out hover:decoration-secondary"
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {children}
            </a>
          ),
          ul: ({ children }) => (
            <ul className="mb-5 list-disc space-y-1.5 pl-5 marker:text-secondary">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-5 list-decimal space-y-1.5 pl-5 marker:text-secondary">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="pl-1.5">{children}</li>
          ),
          blockquote: ({ children }) => (
            <blockquote className="mb-5 border-l border-secondary/40 pl-4 text-primary italic">
              {children}
            </blockquote>
          ),
          code: ({ className, children }: ComponentProps<"code">) => {
            const expression = String(children);

            if (hasClass(className, "math-inline")) {
              return (
                <span
                  className="math-inline"
                  dangerouslySetInnerHTML={{
                    __html: renderMath(expression, false),
                  }}
                />
              );
            }

            if (hasClass(className, "math-display")) {
              return (
                <div
                  className="math-display my-6"
                  dangerouslySetInnerHTML={{
                    __html: renderMath(expression, true),
                  }}
                />
              );
            }

            if (className) {
              return <code className={className}>{children}</code>;
            }

            return (
              <code className="rounded bg-secondary/10 px-1.5 py-0.5 font-mono text-[0.9em] text-primary">
                {children}
              </code>
            );
          },
          pre: ({ children, node }) => {
            const codeNode = node?.children?.[0];
            const className =
              codeNode &&
              "type" in codeNode &&
              codeNode.type === "element" &&
              Array.isArray(codeNode.properties?.className)
                ? codeNode.properties.className.join(" ")
                : undefined;

            if (hasClass(className, "math-display")) {
              return <>{children}</>;
            }

            return (
              <pre className="mb-6 overflow-x-auto rounded-lg bg-primary/[0.03] p-4 font-mono text-[0.85em] leading-6">
                {children}
              </pre>
            );
          },
          table: ({ children }) => (
            <div className="mb-6 overflow-x-auto">
              <table className="w-full border-collapse text-left">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-secondary/30 px-3 py-2 font-semibold text-primary">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-secondary/15 px-3 py-2">{children}</td>
          ),
          hr: () => <hr className="my-10 border-secondary/20" />,
          img: ({ src, alt }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={alt ?? ""}
              className="my-8 w-full rounded-lg"
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
