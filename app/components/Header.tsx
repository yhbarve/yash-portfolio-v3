import Link from "next/link";
import { HeaderInterface } from "../util/HeaderInterface";

export default function Header({
  left,
  center,
  right,
  back,
  children,
}: HeaderInterface) {
  return (
    <div className="relative">
      {back ? (
        <Link
          href="/"
          className="font-semibold text-secondary fixed top-16 left-[calc(50%-21.5rem)] z-10 hidden -translate-x-full whitespace-nowrap underline decoration-transparent decoration-[0.5px] underline-offset-[3px] transition-[text-decoration-color,color] duration-500 ease-out hover:text-secondary hover:decoration-secondary lg:block"
        >
          Yash Barve
        </Link>
      ) : null}

      <div className="header flex items-baseline justify-between gap-4 border-b border-accent pb-2">
        <div className="font-semibold">{left}</div>
        {center ? <div>{center}</div> : null}
        <div className="text-secondary">{right}</div>
      </div>

      {children}
    </div>
  );
}
