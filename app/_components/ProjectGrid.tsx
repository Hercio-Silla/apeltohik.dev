import Link from "next/link";
import Cover from "./Cover";
import type { Project } from "../_data/content";

export default function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid">
      {items.map((p) => (
        <Link key={p.slug} href={`/projects/${p.slug}`} className="tile">
          <Cover p={p} />
          <div className="tile-hover">
            <span className="tile-title">{p.title}</span>
            <span className="tile-short">{p.short}</span>
            <span className="tile-cta">View project →</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
