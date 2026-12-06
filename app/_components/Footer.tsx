import { person } from "../_data/content";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <p className="footer-big">
        Let&apos;s make <em>something.</em>
      </p>
      <div className="footer-row">
        <a href={`mailto:${person.email}`}>{person.email}</a>
        <span className="footer-links">
          {person.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </span>
      </div>
    </footer>
  );
}
