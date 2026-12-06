// Edit everything here — the pages read from this file.

export const person = {
  handle: "apeltohik",
  name: "Hercio",
  intro: "Hi, I'm Hercio, an iOS developer and UI/UX designer based in Bali and Timor-Leste.",
  quote: ["I design it, then I build it:", "apps that feel as good as they look"],
  roles: ["iOS Developer", "UI/UX Designer"],
  email: "hello@apeltohik.dev", // TODO: replace with your real email
  links: [
    { label: "GitHub", href: "https://github.com/Hercio-Silla" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" }, // TODO
  ],
};

export type Project = {
  slug: string;
  title: string;
  short: string; // shown on hover
  summary: string; // shown at the top of the project page
  cover: "red" | "butter" | "marine";
  icon: "keys" | "mic" | "croc" | "heart";
  year?: string;
  role?: string[];
  deliverables?: string[];
  website?: { label: string; href: string };
  stack?: string[];
  challenge?: string[];
  impact?: string[];
};

export const projects: Project[] = [
  {
    slug: "kotek",
    title: "Kotek",
    short: "Practise Balinese gamelan alone, with an iPad app and our own sensor kit.",
    summary:
      "An iOS and iPadOS app with our own IoT sensor kit that helps young Balinese practise the gamelan gangsa on their own. Built with Mekar Bhuana, it was one of three projects out of 42 invited to the Apple Developer Academy Indonesia graduation in Jakarta.",
    cover: "red",
    icon: "keys",
    year: "2026",
    role: [], // TODO: your role on Kotek
    deliverables: ["iOS & iPadOS app", "IoT sensor kit", "Firmware", "Marketing website"],
    website: { label: "kotek.app", href: "https://kotek.app" },
    stack: ["Swift", "SwiftUI", "Core Bluetooth", "ESP32", "AVFoundation", "Vision", "Core ML", "Supabase", "Next.js"],
    challenge: [
      "Young Balinese still want to play gamelan, but joining a sekaa means a rehearsal commitment most can't take on.",
      "Kotekan only exists when two players interlock, so it's hard to practise alone.",
    ],
    impact: [
      "One of 3 projects out of 42 invited to the national graduation in Jakarta, and featured by IDN Times, Uzone and kumparan.",
      "On the App Store for iPhone and iPad, paired with our own ESP32 piezo-sensor kit over Bluetooth.",
    ],
  },
  {
    slug: "melodash",
    title: "Melodash",
    short: "A couch-multiplayer singing battle that scores how you feel a song.",
    summary:
      "A couch-multiplayer singing battle for the Mac that scores how you feel a song, not just whether you hit the notes. Live pitch tracking and a custom Core ML expression model run entirely on-device.",
    cover: "butter",
    icon: "mic",
    year: "2026",
    role: [], // TODO: your role on Melodash
    deliverables: ["macOS app", "Custom ML model", "Marketing website"],
    website: { label: "melodash.app", href: "https://www.melodash.app" },
    stack: ["Swift", "SwiftUI", "SwiftData", "AVFoundation", "Accelerate", "Vision", "Core ML", "Create ML", "MusicKit"],
    challenge: [
      "Push Apple's audio and video frameworks with live microphone and camera input at the same time.",
      "Karaoke apps only check pitch; we wanted to reward performance and emotion too, with no server.",
    ],
    impact: [
      "A dual-signal scoring engine: pitch analysis on the voice and a custom expression classifier on the face, blended live.",
      "Apple Music, imported songs and synced lyrics on one audio clock.",
    ],
  },
  {
    slug: "lafaek",
    title: "Lafaek",
    short: "Learn a language with Lafaek, a crocodile who cheers, coaches and teases.",
    summary: "A language-learning app led by Lafaek, a crocodile mascot that cheers, coaches and teases in character.",
    cover: "marine",
    icon: "croc",
    // TODO: year, role, deliverables, stack, challenge, impact
  },
  {
    slug: "healder",
    title: "Healder",
    short: "An app I built with my friends for Challenge 3 at the Apple Developer Academy.", // TODO
    summary: "An app I built with my friends for Challenge 3 at the Apple Developer Academy.", // TODO
    cover: "butter",
    icon: "heart",
    // TODO: year, role, deliverables, stack, challenge, impact
  },
];
