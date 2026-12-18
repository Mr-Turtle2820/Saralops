/** "Simple" in the languages of the places we work with, for the Saral card on /about. Hindi comes first and the loop returns to it. */
export type SaralWord = { word: string; language: string; country: string; lang: string; dir: "ltr" | "rtl" };

export const saralWords: SaralWord[] = [
  { word: "सरल", language: "Hindi", country: "India", lang: "hi", dir: "ltr" },
  { word: "Simple", language: "English", country: "USA / Australia", lang: "en", dir: "ltr" },
  { word: "Einfach", language: "German", country: "Germany", lang: "de", dir: "ltr" },
  { word: "Sencillo", language: "Spanish", country: "Spain", lang: "es", dir: "ltr" },
  { word: "Semplice", language: "Italian", country: "Italy", lang: "it", dir: "ltr" },
  { word: "Simples", language: "Portuguese", country: "Portugal", lang: "pt-PT", dir: "ltr" },
  { word: "Eenvoudig", language: "Dutch", country: "Netherlands", lang: "nl", dir: "ltr" },
  { word: "Enkel", language: "Swedish", country: "Sweden", lang: "sv", dir: "ltr" },
  { word: "Prosty", language: "Polish", country: "Poland", lang: "pl", dir: "ltr" },
  { word: "Απλό", language: "Greek", country: "Greece", lang: "el", dir: "ltr" },
  { word: "Basit", language: "Turkish", country: "Türkiye", lang: "tr", dir: "ltr" },
  { word: "פשוט", language: "Hebrew", country: "Israel", lang: "he", dir: "rtl" },
  { word: "Простой", language: "Russian", country: "Russia", lang: "ru", dir: "ltr" },
  { word: "简单", language: "Chinese", country: "Singapore", lang: "zh-Hans", dir: "ltr" },
  { word: "簡単", language: "Japanese", country: "Japan", lang: "ja", dir: "ltr" },
  { word: "간단", language: "Korean", country: "South Korea", lang: "ko", dir: "ltr" },
];
