import { Noto_Sans, Noto_Sans_Devanagari, Noto_Sans_Hebrew, Noto_Sans_JP, Noto_Sans_KR, Noto_Sans_SC } from "next/font/google";

// Imported only by the Saral card, so these faces exist on /about and nowhere else. None is preloaded: a preload would ride
// along with every prefetch of /about and download on every page. Hindi loads as soon as /about renders it; the rest are
// fetched by the card just before their turn, and the CJK fonts only in the slices those words need.
const devanagari = Noto_Sans_Devanagari({ weight: "400", subsets: ["devanagari"], preload: false });
const greekCyrillic = Noto_Sans({ weight: "400", subsets: ["greek", "cyrillic"], preload: false });
const hebrew = Noto_Sans_Hebrew({ weight: "400", subsets: ["hebrew"], preload: false });
const chinese = Noto_Sans_SC({ weight: "400", preload: false });
const japanese = Noto_Sans_JP({ weight: "400", preload: false });
const korean = Noto_Sans_KR({ weight: "400", preload: false });

/** The font for each word that General Sans can't draw, by lang code. */
export const saralFonts: Record<string, string> = {
  hi: devanagari.style.fontFamily,
  el: greekCyrillic.style.fontFamily,
  ru: greekCyrillic.style.fontFamily,
  he: hebrew.style.fontFamily,
  "zh-Hans": chinese.style.fontFamily,
  ja: japanese.style.fontFamily,
  ko: korean.style.fontFamily,
};
