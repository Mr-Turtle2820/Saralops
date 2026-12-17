import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import type { Question } from "@/content/site";
import { Icon } from "./icon";

/** Native disclosure widgets: keyboard, find-in-page and no-script all work. The shared name keeps one open at a time. */
export function Faq({ items, name }: { items: Question[]; name: string }) {
  return (
    <div className="border-t border-line">
      {items.map(({ question, answer }) => (
        <details key={question} name={name} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.125rem] leading-snug [&::-webkit-details-marker]:hidden">
            {question}
            <span className="flex-none text-muted transition-transform duration-200 ease-out group-open:-rotate-180 motion-reduce:transition-none">
              <Icon icon={ArrowDown01Icon} size={20} />
            </span>
          </summary>
          <p className="appear max-w-[40rem] pb-6 leading-relaxed text-muted">{answer}</p>
        </details>
      ))}
    </div>
  );
}
