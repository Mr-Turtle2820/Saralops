import { Icon, type IconSvgElement } from "./icon";

/** A workflow drawn the way n8n draws it: square nodes on a wire, the trigger filled in. */
export function NodeChain({ icons }: { icons: IconSvgElement[] }) {
  return (
    <div className="flex items-center" aria-hidden="true">
      {icons.map((icon, i) => (
        <div key={i} className="contents">
          {i > 0 && <span className="h-0.5 min-w-1.5 flex-1 bg-line" />}
          <span
            className={`grid aspect-square w-12 min-w-0 place-items-center ${i === 0 ? "rounded-[18px_8px_8px_18px] bg-accent text-accent-fg" : "rounded-[8px] border border-line bg-bg"}`}
          >
            <Icon icon={icon} size={20} />
          </span>
        </div>
      ))}
    </div>
  );
}
