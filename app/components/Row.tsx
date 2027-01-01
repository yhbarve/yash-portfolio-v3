import Link from "next/link";
import { DataRow } from "../util/DataRowInterface";

export default function Row({ item }: { item: DataRow }) {
  const isExternal = Boolean(
    item.link?.startsWith("http") || item.link?.startsWith("mailto:"),
  );
  const titleHoverUnderline = item.link ? "row-hover-underline" : "";

  const content = (
    <>
      <div className="work-item-left min-w-0 flex-1 flex flex-col">
        <div
          className={`work-item-title flex w-fit max-w-full items-center ${titleHoverUnderline}`.trim()}
        >
          <div className="font-semibold">{item.title}</div>
          {item.secondaryTitle ? (
            <div>, {item.secondaryTitle}</div>
          ) : null}
        </div>
        {item.description ? (
          <div className="work-item-description text-secondary">
            {item.description}
          </div>
        ) : null}
      </div>
      <div className="work-item-right shrink-0 text-secondary">{item.right}</div>
    </>
  );

  if (item.link) {
    return (
      <Link
        href={item.link}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="group flex justify-between gap-4 rounded-md cursor-pointer p-2"
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="flex justify-between gap-4 rounded-md cursor-default p-2">
      {content}
    </div>
  );
}
