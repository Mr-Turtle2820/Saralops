import { mix } from "./color";
import type { Tokens } from "./theme";

const svg = (width: number, height: number, body: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${body}</svg>`)}`;

const shades = (t: Tokens) => ({
  ink: mix(t["orb-1"], "#000000", 0.86),
  deep: t["orb-1"],
  mid: t["orb-2"],
  bright: t["orb-3"],
  pale: mix(t["orb-3"], "#ffffff", 0.65),
  vein: mix(t["orb-3"], t.accent, 0.4),
});

/** The darkest orb shade; also what a ray sees when it misses the art. */
export const orbInk = (tokens: Tokens) => shades(tokens).ink;

/** The picture the glass orb refracts. */
export const orbArt = (tokens: Tokens) => {
  const { ink, deep, mid, bright, pale, vein } = shades(tokens);
  const veins = [0, 28, 63, 97, 131, 160]
    .map(
      (angle, i) =>
        `<ellipse cx="400" cy="400" rx="${90 + i * 32}" ry="262" transform="rotate(${angle} 400 400)" fill="none" stroke="${i % 2 ? vein : bright}" stroke-opacity="${i % 2 ? 0.7 : 0.55}" stroke-width="${5 + (i % 3) * 6}"/>`,
    )
    .join("");
  return svg(
    800,
    800,
    `<defs><filter id="a" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="24"/></filter><filter id="b"><feGaussianBlur stdDeviation="4"/></filter><clipPath id="c"><circle cx="400" cy="400" r="400"/></clipPath></defs>
    <g clip-path="url(#c)"><rect width="800" height="800" fill="${ink}"/>
    <g filter="url(#a)"><circle cx="260" cy="280" r="95" fill="${deep}"/><ellipse cx="440" cy="520" rx="150" ry="72" fill="${mid}"/><ellipse cx="480" cy="545" rx="70" ry="30" fill="${pale}"/><circle cx="545" cy="290" r="55" fill="${bright}"/><circle cx="400" cy="380" r="95" fill="${ink}"/><rect x="128" y="360" width="36" height="130" fill="${pale}"/><rect x="636" y="330" width="34" height="120" fill="${pale}"/></g>
    <g filter="url(#b)">${veins}</g></g>`,
  );
};

/** Braided glass strands for the pill inside the headline, on a dark plate that leans towards accent-2. */
export const strandArt = (tokens: Tokens) => {
  const { ink, deep, mid, bright, pale, vein } = shades(tokens);
  const accent2 = tokens["accent-2"];
  const plate = accent2 ? [mix(ink, bright, 0.1), mix(ink, accent2, 0.38)] : [ink, ink];
  const strand = (phase: number, from: string, to: string, i: number) => {
    const points = Array.from({ length: 41 }, (_, n) => {
      const x = -20 + n * 11;
      return `${x} ${(100 + Math.sin(x / 46 + phase) * 44 - (x - 200) * 0.12).toFixed(1)}`;
    }).join(" L");
    return `<linearGradient id="g${i}" x1="0" x2="1" y1="0" y2=".4"><stop offset="0" stop-color="${from}"/><stop offset=".35" stop-color="${ink}"/><stop offset=".6" stop-color="${to}"/><stop offset="1" stop-color="${from}"/></linearGradient>
    <path d="M${points}" fill="none" stroke="${ink}" stroke-width="40"/><path d="M${points}" fill="none" stroke="url(#g${i})" stroke-width="34"/><path d="M${points}" fill="none" stroke="${pale}" stroke-opacity=".75" stroke-width="2.5" transform="translate(0 -11)"/><path d="M${points}" fill="none" stroke="${vein}" stroke-opacity=".6" stroke-width="4" transform="translate(0 10)"/>`;
  };
  return svg(
    400,
    200,
    `<linearGradient id="plate" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${plate[0]}"/><stop offset="1" stop-color="${plate[1]}"/></linearGradient><rect width="400" height="200" fill="url(#plate)"/>${strand(0, deep, mid, 0)}${strand(2.1, mid, bright, 1)}${strand(4.2, bright, deep, 2)}`,
  );
};
