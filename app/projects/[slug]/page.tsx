import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cover from "../../_components/Cover";
import Footer from "../../_components/Footer";
import Header from "../../_components/Header";
import { projects } from "../../_data/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.title} — Hercio` : "Project — Hercio", description: p?.summary };
}

function List({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <ul>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  const meta = [
    { label: "Role", items: p.role },
    { label: "Year", items: p.year ? [p.year] : undefined },
    { label: "Deliverable", items: p.deliverables },
  ].filter((m) => m.items?.length);

  return (
    <div className="page">
      <Header />
      <main className="detail">
        <Link href="/projects" className="back">← All projects</Link>

        <section className="detail-head">
          <div className="detail-cover">
            <Cover p={p} />
          </div>
          <div>
            <h1>{p.title}</h1>
            {p.context && <p className="detail-context">{p.context}</p>}
            <p className="detail-summary">{p.summary}</p>
            {p.website && (
              <a className="btn" href={p.website.href} target="_blank" rel="noreferrer">
                {p.website.label} ↗
              </a>
            )}
          </div>
        </section>

        {p.images?.length ? (
          <section className="gallery">
            {p.images.map((img) => (
              <figure key={img.src}>
                <Image src={img.src} alt={img.alt} width={1600} height={1051} sizes="(max-width: 720px) 100vw, 1080px" />
              </figure>
            ))}
          </section>
        ) : null}

        {(meta.length > 0 || p.stack?.length) && (
          <section className="detail-meta">
            {meta.map((m) => (
              <div key={m.label}>
                <h2>{m.label}</h2>
                <List items={m.items} />
              </div>
            ))}
            {p.stack?.length ? (
              <div className="detail-stack">
                <h2>Tech stack</h2>
                <ul className="chips">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
        )}

        {p.challenge?.length || p.impact?.length ? (
          <section className="detail-story">
            {p.challenge?.length ? (
              <div>
                <h2>Core challenge</h2>
                <List items={p.challenge} />
              </div>
            ) : null}
            {p.impact?.length ? (
              <div>
                <h2>Key impact</h2>
                <List items={p.impact} />
              </div>
            ) : null}
          </section>
        ) : null}
      </main>
      <Footer />
    </div>
  );
}
