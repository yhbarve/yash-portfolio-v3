import { DataRow } from "../util/DataRowInterface";

export default function Row({ item }: { item: DataRow }) {
  const isExternal = Boolean(item.link?.startsWith("http"));

  return (
    <div className="flex justify-between gap-4">
      <a
        href={item.link}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="work-item-left group min-w-0 flex-1 flex flex-col sm:flex-row underline decoration-transparent decoration-[0.5px] underline-offset-[3px] transition-[text-decoration-color,color] duration-500 ease-out hover:decoration-secondary"
      >
        <div className="work-item-title">{item.title}</div>
        {item.description ? (
          <div className="work-item-description text-secondary transition-colors duration-300 group-hover:text-primary">
            <span className="hidden sm:inline">,</span> {item.description}
          </div>
        ) : null}
      </a>
      <div className="work-item-right shrink-0 text-secondary">{item.right}</div>
    </div>
  );
}
