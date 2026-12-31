import Link from "next/link";
import ExpandableRow from "./ExpandableRow";
import Row from "./Row";
import { DataRow } from "../util/DataRowInterface";

export default function Section({
  title,
  hoverTitle,
  href,
  items,
}: {
  title: string;
  hoverTitle?: string;
  href?: string;
  items: DataRow[];
}) {
  if (items.length === 0) {
    return null;
  }

  const titleContent = hoverTitle ? (
    <span className="relative inline-grid">
      <span className="col-start-1 row-start-1 transition-opacity duration-500 ease-out group-hover:opacity-0">
        {title}
      </span>
      <span
        aria-hidden
        className="pointer-events-none col-start-1 row-start-1 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
      >
        {hoverTitle}
      </span>
    </span>
  ) : (
    title
  );

  const titleClassName = `myname sm:col-span-1 text-secondary font-semibold${
    hoverTitle ? " group" : ""
  }${
    href
      ? " cursor-pointer underline decoration-transparent decoration-[0.5px] underline-offset-[3px] transition-[text-decoration-color] duration-500 ease-out hover:decoration-secondary"
      : ""
  }`;

  return (
    <div className="header sm:grid sm:grid-cols-6 sm:pt-8 pt-4">
      {href ? (
        <Link href={href} className={titleClassName}>
          {titleContent}
        </Link>
      ) : (
        <div className={titleClassName}>{titleContent}</div>
      )}
      <div className="work-list sm:col-span-5 flex flex-col gap-1 sm:pt-0">
        {items.map((item) =>
          item.content !== undefined ? (
            <ExpandableRow
              key={item.title}
              item={item}
              content={item.content}
            />
          ) : (
            <Row key={item.title} item={item} />
          ),
        )}
      </div>
    </div>
  );
}
