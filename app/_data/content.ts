// Edit everything here — the page reads from this file.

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

export const projects: { title: string; body: string; tags: string[]; team?: string }[] = [
  {
    title: "Kotek",
    body: "An iOS and iPadOS app with our own IoT sensor kit that helps young Balinese practise the gamelan gangsa on their own. Built with Mekar Bhuana, and one of three projects out of 42 invited to the Apple Developer Academy Indonesia graduation.",
    tags: ["iOS", "iPadOS", "IoT"],
    team: "with Babono",
  },
  {
    title: "Melodash",
    body: "A couch-multiplayer singing battle for the Mac that scores how you feel a song, not just the notes. Live pitch tracking and an on-device Core ML expression model.",
    tags: ["macOS", "Core ML", "Game UI"],
    team: "with Babono",
  },
  {
    title: "Lafaek",
    body: "A language-learning app led by Lafaek, a crocodile mascot that cheers, coaches and teases in character.",
    tags: ["Character design", "Figma", "SwiftUI"],
  },
  {
    title: "Healder",
    body: "An app I built with my friends for Challenge 3 at the Apple Developer Academy.", // TODO: one-line pitch
    tags: ["iOS", "Team project"],
  },
];
