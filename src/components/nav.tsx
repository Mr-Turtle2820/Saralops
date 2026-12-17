import { PlusSignIcon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { useId } from "react";
import { contactHref, navLinks } from "@/lib/content";
import { Icon } from "./icon";
import { Logo } from "./logo";

export function Nav() {
  const menuId = useId();
  return (
    <header className="container-page relative z-10 flex items-center justify-between gap-4 pt-6 @3xl:pt-8">
      <Link href="/" aria-label="SaralOps home">
        <Logo />
      </Link>
      <div className="flex items-center gap-2.5">
        <nav aria-label="Main" className="hidden h-12 items-center rounded-[10px] bg-surface px-2 @3xl:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-[6px] px-4 py-1.5 text-[0.9375rem]">
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          popoverTarget={menuId}
          className="press flex h-12 items-center gap-3 rounded-[10px] bg-accent pr-4 pl-1.5 font-medium text-accent-fg"
        >
          <span className="grid size-9 place-items-center rounded-[6px] bg-accent-fg text-accent">
            <Icon icon={PlusSignIcon} />
          </span>
          Menu
        </button>
      </div>
      <div
        id={menuId}
        popover="auto"
        className="menu-panel fixed top-20 right-[max(1.25rem,calc((100vw-90rem)/2+3.875rem))] left-auto m-0 w-64 rounded-[14px] border border-line bg-surface p-2 text-text @3xl:top-[5.5rem]"
      >
        {[...navLinks, { label: "Palette lab", href: "/design-lab" }, { label: "Email me", href: contactHref }].map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded-[8px] px-3 py-2.5 hover:bg-accent-soft focus-visible:bg-accent-soft"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
