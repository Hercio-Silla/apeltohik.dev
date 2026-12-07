import Link from "next/link";
import Avatar from "./_components/Avatar";
import Footer from "./_components/Footer";
import Header from "./_components/Header";
import PixelField from "./_components/PixelField";
import ProjectGrid from "./_components/ProjectGrid";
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
          <div className="section-head">
            <h2 className="section-title">Selected work</h2>
            <Link href="/projects" className="more">All projects →</Link>
          </div>
          <ProjectGrid items={projects.slice(0, 4)} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
