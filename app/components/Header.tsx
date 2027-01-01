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
    <div className="relative px-2">
      {href && hrefText ? (
        <Link
          href={href}
          className="mb-2 hidden w-fit font-semibold text-secondary row-hover-underline sm:inline-block lg:fixed lg:top-16 lg:left-[calc(50%-21.5rem)] lg:z-10 lg:mb-0 lg:-translate-x-full lg:whitespace-nowrap"
        >
          {hrefText}
        </Link>
      ) : null}

      <div
        data-theme-lock
        className="header flex items-baseline justify-between gap-4 border-b-[0.5px] border-[var(--text-primary)] pb-2"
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
