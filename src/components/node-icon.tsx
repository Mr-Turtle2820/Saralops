import {
  AiBrain01Icon,
  ArrowRightDoubleIcon,
  Clock01Icon,
  Copy01Icon,
  Edit02Icon,
  File01Icon,
  FilterIcon,
  GitBranchIcon,
  GitMergeIcon,
  Globe02Icon,
  HourglassIcon,
  InputTextIcon,
  Layers01Icon,
  Mail01Icon,
  SourceCodeIcon,
  SplitIcon,
  StopCircleIcon,
  WebhookIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Glyph, NodeIcon as Icon } from "@/lib/n8n-nodes";
import type { IconSvgElement } from "./icon";

export const glyphs: Record<Glyph, IconSvgElement> = {
  ai: AiBrain01Icon,
  branch: GitBranchIcon,
  clock: Clock01Icon,
  code: SourceCodeIcon,
  copy: Copy01Icon,
  edit: Edit02Icon,
  file: File01Icon,
  filter: FilterIcon,
  form: InputTextIcon,
  globe: Globe02Icon,
  layers: Layers01Icon,
  mail: Mail01Icon,
  merge: GitMergeIcon,
  skip: ArrowRightDoubleIcon,
  split: SplitIcon,
  stop: StopCircleIcon,
  wait: HourglassIcon,
  webhook: WebhookIcon,
};

/** What is on a node, in the text colour and sized by the font size around it. App logos need <AppLogos /> on the page. */
export function NodeIcon({ icon }: { icon: Icon }) {
  if ("letter" in icon) return <span className="text-[0.95em] leading-none font-medium">{icon.letter}</span>;
  if ("glyph" in icon) return <HugeiconsIcon icon={glyphs[icon.glyph]} size="1.1em" strokeWidth={1.5} aria-hidden="true" />;
  return (
    <svg className="size-[0.92em]" fill="currentColor" aria-hidden="true">
      <use href={`#app-${icon.app}`} />
    </svg>
  );
}
