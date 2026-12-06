import Link from "next/link";
import Avatar from "./_components/Avatar";
import Cover from "./_components/Cover";
import Footer from "./_components/Footer";
import Header from "./_components/Header";
import PixelField from "./_components/PixelField";
import { person, projects } from "./_data/content";

export default function Home() {
  return (
    <div className="page">
      <Header />

      <main>
        <section className="hero">
          <PixelField />
          <div className="hero-inner">
            <div className="intro-row">
              <p className="intro">{person.intro}</p>
              <Avatar />
            </div>
            <h1 className="quote">
              {person.quote[0]}
              <em>{person.quote[1]}</em>
            </h1>
            <ul className="roles">
              {person.roles.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="work" className="work">
          <h2 className="section-title">Selected work</h2>
          <div className="grid">
            {projects.map((p) => (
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
        </section>
      </main>

      <Footer />
    </div>
  );
}
