"use client";

import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { toggleMode } from "@/lib/use-mode";
import { Icon } from "./icon";

const label = "Switch between dark and light";

/** Sun in dark mode, moon in light: the mode you'd switch to. CSS picks, so it is right before React has loaded. */
function ModeIcon() {
  return (
    <span className="grid">
      <span className="mode-icon mode-sun">
        <Icon icon={Sun03Icon} size={20} />
      </span>
      <span className="mode-icon mode-moon">
        <Icon icon={Moon02Icon} size={20} />
      </span>
    </span>
  );
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={(event) => toggleMode(event.currentTarget)}
      aria-label={label}
      title={label}
      className="press hidden size-12 place-items-center rounded-[10px] bg-surface @4xl:grid"
    >
      <ModeIcon />
    </button>
  );
}

export function ThemeMenuItem() {
  return (
    <button
      type="button"
      onClick={(event) => toggleMode(event.currentTarget)}
      aria-label={label}
      className="flex w-full items-center justify-between rounded-[8px] px-3 py-2.5 text-left hover:bg-accent-soft focus-visible:bg-accent-soft"
    >
      <span className="only-dark">Light mode</span>
      <span className="only-light">Dark mode</span>
      <ModeIcon />
    </button>
  );
}
