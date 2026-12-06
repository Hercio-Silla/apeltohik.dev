import { PALETTE } from "./pixels";

// Draws a pixel grid as crisp SVG rects, merging same-colour runs per row.
export default function Sprite({
  rows,
  width = 26,
  crop,
  className,
}: {
  rows: string[];
  width?: number;
  crop?: [number, number, number, number];
  className?: string;
}) {
  const rects: React.ReactElement[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x];
      if (c === ".") {
        x++;
        continue;
      }
      let n = 1;
      while (row[x + n] === c) n++;
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={n} height={1} fill={PALETTE[c]} />);
      x += n;
    }
  });
  const vb = crop ?? [0, 0, width, rows.length];
  return (
    <svg className={className} viewBox={vb.join(" ")} shapeRendering="crispEdges" aria-hidden>
      {rects}
    </svg>
  );
}
