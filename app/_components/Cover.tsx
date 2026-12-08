import Image from "next/image";
import type { Project } from "../_data/content";

// Pixel icons for project covers. "#" = filled pixel.
const ICONS: Record<Project["icon"], string[]> = {
  keys: [
    "...........",
    "#.#.#.#.#.#",
    "#.#.#.#.#.#",
    "#.#.#.#.#.#",
    "###########",
    "...........",
    "#.........#",
    "#.........#",
  ],
  mic: [
    "...###...",
    "..#####..",
    "..#####..",
    "..#####..",
    "#.#####.#",
    "#..###..#",
    ".#.....#.",
    "..#####..",
    "....#....",
    "..#####..",
  ],
  croc: [
    "....##.##....",
    "...#######...",
    "..#########..",
    "#############",
    "#.#.#.#.#.#.#",
    ".............",
    "#.#.#.#.#.#.#",
    "#############",
  ],
  heart: [
    ".##...##.",
    "####.####",
    "#########",
    "#########",
    ".#######.",
    "..#####..",
    "...###...",
    "....#....",
  ],
};

export function PixelIcon({ icon, className }: { icon: Project["icon"]; className?: string }) {
  const rows = ICONS[icon];
  const w = Math.max(...rows.map((r) => r.length));
  return (
    <svg className={className} viewBox={`0 0 ${w} ${rows.length}`} shapeRendering="crispEdges" aria-hidden>
      {rows.flatMap((r, y) =>
        [...r].map((c, x) => (c === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" /> : null))
      )}
    </svg>
  );
}

export default function Cover({ p }: { p: Project }) {
  if (p.coverImage) {
    return (
      <div className="cover cover-photo">
        <Image src={p.coverImage} alt="" fill sizes="(max-width: 960px) 50vw, 300px" />
        <span className="cover-label">{p.title}</span>
      </div>
    );
  }
  return (
    <div className={`cover cover-${p.cover}`}>
      <PixelIcon icon={p.icon} className="cover-icon" />
      <span className="cover-title">{p.title}</span>
    </div>
  );
}
