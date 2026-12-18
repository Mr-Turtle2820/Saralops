"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { saralWords as words, type SaralWord } from "@/content/saral-words";
import styles from "./saral-card.module.css";

const hold = (i: number) => (i === 0 ? 3500 : 2400);
// Graphemes, not code points, so a Devanagari letter and its vowel sign, or a Hangul syllable, move as one.
const graphemes = (w: SaralWord) => Array.from(new Intl.Segmenter(w.lang, { granularity: "grapheme" }).segment(w.word), (s) => s.segment);

/** The sage card on /about: "simple" in each language in turn, starting from and returning to सरल. */
export function SaralCard({ fonts, children }: { fonts: Record<string, string>; children: React.ReactNode }) {
  const card = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState({ now: 0, before: -1 });
  const [hover, setHover] = useState(false);
  const [offscreen, setOffscreen] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [still, setStill] = useState(true);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting));
    io.observe(card.current!);
    const visibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", visibility);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => setStill(reduce.matches);
    motion();
    reduce.addEventListener("change", motion);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      reduce.removeEventListener("change", motion);
    };
  }, []);

  const running = !hover && !offscreen && !hidden && !still;
  useEffect(() => {
    if (!running) return;
    const next = (shown.now + 1) % words.length;
    const w = words[next];
    // Fetch the next word's font while this one holds, so it never appears in a fallback face.
    const ready = fonts[w.lang] ? document.fonts.load(`400 1em ${fonts[w.lang]}`, w.word).catch(() => {}) : Promise.resolve();
    let live = true;
    const timer = setTimeout(() => void ready.then(() => live && setShown({ now: next, before: shown.now })), hold(shown.now));
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [running, shown, fonts]);

  const now = still ? 0 : shown.now;
  const animate = !still && shown.before >= 0;

  // Long words shrink to fit the card; none grows past सरल's size, and the card never changes size.
  useLayoutEffect(() => {
    const fit = () => {
      const word = box.current?.querySelector<HTMLElement>("[data-now]");
      if (word) word.style.scale = String(Math.min(1, box.current!.clientWidth / word.offsetWidth));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box.current!);
    return () => ro.disconnect();
  }, [now]);

  return (
    <div
      ref={card}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      className="rounded-[20px] bg-accent p-7 text-accent-fg @3xl:p-10"
    >
      <p className="text-[clamp(4rem,9cqw,7.5rem)] leading-[1.15]">
        <span className="sr-only">Saral, meaning simple in Hindi</span>
        <span ref={box} aria-hidden="true" className="relative block h-[1.15em]">
          {(animate ? [shown.before, now] : [now]).map((k) => {
            const w = words[k];
            return (
              <span
                key={k}
                data-now={k === now ? "" : undefined}
                lang={w.lang}
                dir={w.dir}
                className={`absolute top-0 left-0 inline-flex origin-left whitespace-nowrap ${animate ? (k === now ? styles.in : styles.out) : ""}`}
                style={{ fontFamily: fonts[w.lang] }}
              >
                {graphemes(w).map((g, i) => (
                  <span key={i} className={styles.char} style={{ "--i": i } as React.CSSProperties}>
                    {g}
                  </span>
                ))}
              </span>
            );
          })}
        </span>
      </p>
      <p key={now} aria-hidden="true" className={`mt-1 text-[0.9375rem] ${animate ? styles.label : ""}`}>
        {words[now].language} · {words[now].country}
      </p>
      {children}
    </div>
  );
}
