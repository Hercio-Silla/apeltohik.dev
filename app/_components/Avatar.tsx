"use client";

import { useState } from "react";
import Sprite from "./Sprite";
import { IDLE, WAVE } from "./pixels";

// Pixel sprite: idle by default, waves and says "Hi!" on hover, focus or tap.
export default function Avatar() {
  const [hi, setHi] = useState(false);

  return (
    <button
      type="button"
      className={`avatar ${hi ? "is-hi" : ""}`}
      aria-label="Say hi to Hercio"
      onMouseEnter={() => setHi(true)}
      onMouseLeave={() => setHi(false)}
      onFocus={() => setHi(true)}
      onBlur={() => setHi(false)}
      onClick={() => setHi((v) => !v)}
    >
      <span className="bubble" aria-hidden>Hi!</span>
      <Sprite rows={IDLE} className="sprite sprite-idle" />
      <Sprite rows={WAVE} className="sprite sprite-wave" />
    </button>
  );
}
