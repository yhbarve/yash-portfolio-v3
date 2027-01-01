import Link from "next/link";
import { DataRow } from "../util/DataRowInterface";

export default function Row({ item }: { item: DataRow }) {
  const isExternal = Boolean(
    item.link?.startsWith("http") || item.link?.startsWith("mailto:"),
  );
  const titleHoverUnderline = item.link ? "row-hover-underline" : "";
  const rowClassName = `${
    item.link ? "group cursor-pointer" : "cursor-default"
  } rounded-md p-2 ${
    item.right
      ? "flex w-full justify-between gap-4"
      : "inline-flex w-fit max-w-full justify-between gap-4 sm:flex sm:w-full"
  }`;

  const content = (
    <>
      <div className="work-item-left min-w-0 flex-1 flex flex-col">
        <div
          className={`work-item-title flex w-fit max-w-full flex-col items-start sm:flex-row sm:items-center ${titleHoverUnderline}`.trim()}
        >
          <div className="font-semibold">{item.title}</div>
          {item.secondaryTitle ? (
            <div>
              <span className="hidden sm:inline">, </span>
              {item.secondaryTitle}
            </div>
          ) : null}
        </div>
        {item.description ? (
          <div
            className={`work-item-description text-secondary ${
              item.secondaryTitle ? "hidden sm:block" : ""
            }`.trim()}
          >
            {item.description}
          </div>
        ) : null}
      </div>
      {item.right ? (
        <div className="work-item-right shrink-0 text-secondary">{item.right}</div>
      ) : null}
    </>
  );

  if (item.link) {
    return (
      <Link
        href={item.link}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        data-theme-lock
        className={rowClassName}
      >
        {content}
      </Link>
    );
  }

  return (
    <div data-theme-lock className={rowClassName}>
      {content}
    </div>
  );
}
