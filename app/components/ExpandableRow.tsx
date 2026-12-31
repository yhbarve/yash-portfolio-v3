import Markdown from "./Markdown";
import { DataRow } from "../util/DataRowInterface";

export default function ExpandableRow({
  item,
  content,
}: {
  item: DataRow;
  content: string;
}) {
  return (
    <details className="group/row">
      <summary className="flex cursor-pointer list-none justify-between gap-4 [&::-webkit-details-marker]:hidden">
        <div className="work-item-left group min-w-0 flex-1 flex flex-col sm:flex-row underline decoration-transparent decoration-[0.5px] underline-offset-[3px] transition-[text-decoration-color] duration-500 ease-out group-hover/row:decoration-secondary group-open/row:decoration-secondary">
          <div className="work-item-title">{item.title}</div>
          {item.description ? (
            <div className="work-item-description text-secondary transition-colors duration-300 group-hover/row:text-primary group-open/row:text-primary">
              <span className="hidden sm:inline">,</span> {item.description}
            </div>
          ) : null}
        </div>
        <div className="work-item-right shrink-0 text-secondary">{item.right}</div>
      </summary>
      {content ? (
        <div className="mt-3 mb-2 border-l border-secondary/30 pl-4">
          <Markdown content={content} />
        </div>
      ) : null}
    </details>
  );
}
