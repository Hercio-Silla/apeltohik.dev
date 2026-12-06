import Link from "next/link";
import Sprite from "./Sprite";
import { IDLE } from "./pixels";
import { person } from "../_data/content";

export default function Header() {
  return (
    <header className="header">
      <Link href="/" className="brand">
        <span className="brand-tile">
          <Sprite rows={IDLE} crop={[2, 0, 21, 20]} />
        </span>
        {person.handle} / {person.name.toLowerCase()}
      </Link>
      <nav>
        <Link href="/#work">Work</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
