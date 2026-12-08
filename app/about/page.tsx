import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../_components/Footer";
import Header from "../_components/Header";
import Image from "next/image";
import { about, person, projects } from "../_data/content";

export const metadata: Metadata = {
  title: "About — Hercio",
  description: about.bio[0],
};

export default function AboutPage() {
  return (
    <div className="page">
      <Header />
      <main className="about">
        <section className="about-head">
          <div className="about-photo">
            <Image src={person.photo} alt={`Photo of ${person.fullName}`} width={900} height={1200} priority sizes="240px" />
          </div>
          <div>
            <h1>{person.fullName}</h1>
            <p className="about-title">{person.title}</p>
            <p className="about-loc">{person.location}</p>
            {about.bio.map((b) => (
              <p key={b} className="about-bio">{b}</p>
            ))}
            <a className="btn" href={person.cv} download>Download CV ↓</a>
          </div>
        </section>

        <section className="about-section">
          <h2 className="section-title">Experience</h2>
          {about.experience.map((e) => (
            <article key={e.org} className="entry">
              <div className="entry-side">
                <span>{e.when}</span>
                {e.where && <span>{e.where}</span>}
              </div>
              <div>
                <h3>{e.org}</h3>
                <p className="entry-role">{e.role}</p>
                <ul>
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className="about-section">
          <h2 className="section-title">Selected projects</h2>
          <ul className="proj-list">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`}>
                  <strong>{p.title}</strong>
                  <span>{[p.role?.join(", "), p.context].filter(Boolean).join(" · ")}</span>
                  <span className="arrow">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="about-section">
          <h2 className="section-title">Skills</h2>
          <div className="skills">
            {about.skills.map((s) => (
              <div key={s.group}>
                <h3>{s.group}</h3>
                <ul className="chips">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="about-section">
          <h2 className="section-title">Education</h2>
          {about.education.map((e) => (
            <article key={e.school} className="entry">
              <div className="entry-side">
                <span>{e.when}</span>
              </div>
              <div>
                <h3>{e.school}</h3>
                <p className="entry-role">{e.degree}</p>
                <p className="entry-note">{e.note}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="about-section">
          <h2 className="section-title">Publication</h2>
          {about.publications.map((p) => (
            <article key={p.title} className="entry">
              <div className="entry-side">
                <span>2024</span>
              </div>
              <div>
                <h3>
                  <a href={p.href} target="_blank" rel="noreferrer" className="pub-link">{p.title} ↗</a>
                </h3>
                <p className="entry-note">{p.detail}</p>
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
