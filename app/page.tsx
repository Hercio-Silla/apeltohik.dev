import Avatar from "./_components/Avatar";
import Sprite from "./_components/Sprite";
import { IDLE } from "./_components/pixels";
import PixelField from "./_components/PixelField";
import { person, projects } from "./_data/content";

export default function Home() {
  return (
    <div className="page">
      <header className="header">
        <a href="#top" className="brand">
          <span className="brand-tile">
            <Sprite rows={IDLE} crop={[2, 0, 21, 20]} />
          </span>
          {person.handle} / {person.name.toLowerCase()}
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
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
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </section>

        <section id="work" className="work">
          <p className="label">Selected work</p>
          <div className="cards">
            {projects.map((p, i) => (
              <article className="card" key={p.title}>
                <span className="card-num">
                  {String(i + 1).padStart(2, "0")}
                  {p.team && <span className="card-team">{p.team}</span>}
                </span>
                <h2>{p.title}</h2>
                <p>{p.body}</p>
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="footer">
        <p className="footer-big">
          Let&apos;s make <em>something.</em>
        </p>
        <div className="footer-row">
          <a className="btn" href={`mailto:${person.email}`}>Email me</a>
          <span className="footer-links">
            <a href={`mailto:${person.email}`}>{person.email}</a>
            {person.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ))}
          </span>
        </div>
      </footer>
    </div>
  );
}
