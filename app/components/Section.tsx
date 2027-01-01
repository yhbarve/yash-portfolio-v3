import Link from "next/link";
import Row from "./Row";
import { DataRow } from "../util/DataRowInterface";

export default function Section({
  title,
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

  return (
    <div className="header sm:pt-8 pt-12">
      <div
        data-theme-lock
        className="flex items-baseline justify-between gap-4 pb-2 pl-2 pr-2"
      >
        <div className="font-semibold">{title}</div>
        {href ? (
          <Link
            href={href}
            className="inline-block w-fit cursor-pointer font-semibold text-secondary row-hover-underline"
          >
            See All
          </Link>
        ) : null}
      </div>
      <div className="work-list flex flex-col gap-0 sm:gap-1 sm:pt-0">
        {items.map((item) => (
          <Row key={item.title} item={item} />
        ))}
      </div>
    </div>
  );
}
