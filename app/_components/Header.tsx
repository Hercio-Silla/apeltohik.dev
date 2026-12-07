import Link from "next/link";
import Nav from "./Nav";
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
      <Nav />
    </header>
  );
}
