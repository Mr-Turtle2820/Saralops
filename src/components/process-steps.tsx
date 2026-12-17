import { Message01Icon, PackageIcon, SourceCodeIcon, TestTube01Icon } from "@hugeicons/core-free-icons";
import { processSteps } from "@/content/site";
import { Icon } from "./icon";

const icons = [Message01Icon, SourceCodeIcon, TestTube01Icon, PackageIcon];

/** Discover, Build, Test, Handover: the studio's own workflow, on a wire. */
export function ProcessSteps() {
  return (
    <ol className="grid gap-9 @3xl:grid-cols-4 @3xl:gap-0">
      {processSteps.map(({ title, body }, i) => (
        <li key={title} className="relative flex gap-5 @3xl:block">
          <div className="flex flex-none items-start @3xl:items-center">
            <span
              className={`grid size-16 flex-none place-items-center ${i === 0 ? "rounded-[24px_10px_10px_24px] bg-accent text-accent-fg" : "rounded-[10px] border border-line bg-surface"}`}
            >
              <Icon icon={icons[i]} size={26} />
            </span>
            {i < processSteps.length - 1 && (
              <>
                <span className="hidden h-0.5 flex-1 bg-line @3xl:block" aria-hidden="true" />
                <span className="absolute top-16 -bottom-9 left-8 w-0.5 bg-line @3xl:hidden" aria-hidden="true" />
              </>
            )}
          </div>
          <div className="@3xl:mt-6 @3xl:pr-8">
            <h3 className="text-[1.375rem] leading-tight tracking-[-0.02em]">{title}</h3>
            <p className="mt-2.5 leading-relaxed text-muted">{body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
