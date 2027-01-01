import Link from "next/link";
import { HeaderInterface } from "../util/HeaderInterface";
import ThemeToggle from "./ThemeToggle";

export default function Header({
  left,
  center,
  right,
  href,
  hrefText,
  children,
}: HeaderInterface) {
  return (
    <div className="relative">
      {href && hrefText ? (
        <div className="mb-2 hidden px-2 sm:block lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-full lg:z-10 lg:mb-0 lg:mr-4 lg:px-0">
          <Link
            href={href}
            className="inline-block w-fit font-semibold text-secondary row-hover-underline lg:pointer-events-auto lg:sticky lg:top-16 lg:whitespace-nowrap"
          >
            {hrefText}
          </Link>
        </div>
      ) : null}

      <div
        data-theme-lock
        className="header flex items-baseline justify-between gap-4 border-b-[0.5px] border-[var(--text-primary)] px-2 pb-2"
      >
        <div className="flex min-w-0 items-center gap-2">
          <ThemeToggle />
          <div className="min-w-0 truncate font-semibold">{left}</div>
        </div>
        {center ? <div>{center}</div> : null}
        <div className="flex shrink-0 items-baseline gap-3 text-secondary">
          {right}
        </div>
      </div>

      {children}
    </div>
  );
}
