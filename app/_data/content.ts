// Edit everything here — the pages read from this file.

export const person = {
  handle: "apeltohik",
  name: "Hercio",
  fullName: "Hercio Venceslau Silla",
  title: "Junior iOS Developer · UI/UX Designer",
  location: "From Timor-Leste · based in Bali, Indonesia",
  intro: "Hi, I'm Hercio, an iOS developer and UI/UX designer from Timor-Leste, based in Bali.",
  quote: ["I design it, then I build it:", "apps that feel as good as they look"],
  roles: ["iOS Developer", "UI/UX Designer"],
  email: "herciosilla2803@gmail.com",
  cv: "/Hercio_CV.pdf",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/herciosilla/" },
    { label: "GitHub", href: "https://github.com/Hercio-Silla" },
  ],
};

export const about = {
  bio: [
    "I'm a junior iOS developer from Timor-Leste and an Informatics Engineering graduate. I build iOS apps with Swift and SwiftUI, and I design them too.",
    "Right now I'm at the Apple Developer Academy @ BINUS in Bali, building user-centred products in teams through Challenge Based Learning, prototyping and agile collaboration.",
  ],
  experience: [
    {
      org: "Apple Developer Academy @ BINUS",
      role: "Junior iOS Developer",
      when: "Mar 2026 – Dec 2026",
      where: "Bali, Indonesia",
      points: [
        "Develop iOS apps with Swift and SwiftUI through team-based product challenges.",
        "Apply Challenge Based Learning and User-Centred Design: research, ideation, prototyping, usability testing and iteration.",
        "Collaborate in agile teams with Git/GitHub, Figma, Sketch, Miro and Lottie.",
      ],
    },
    {
      org: "iCodeWave Community",
      role: "iOS Mobile Developer",
      when: "Mar 2024 – Jul 2024",
      where: "",
      points: ["Built hands-on iOS projects with Swift, SwiftUI, UIKit, Firebase, Xcode and MVVM."],
    },
  ],
  skills: [
    { group: "iOS", items: ["Swift", "SwiftUI", "AVFoundation", "MVVM"] },
    { group: "Backend & Tools", items: ["Firebase", "Supabase", "REST API", "Xcode", "VS Code", "Git", "GitHub"] },
    { group: "Design & Product", items: ["Figma", "Sketch", "Miro", "Lottie", "UCD", "CBL", "Prototyping", "Agile"] },
  ],
  education: [
    {
      school: "Universitas Dian Nuswantoro",
      degree: "Bachelor of Informatics Engineering",
      when: "2021 – 2025",
      note: "GPA 3.79 / 4.00 · Graduated 27 August 2025",
    },
  ],
  publications: [
    {
      title: "Kriptografi Teks Berbasis Algoritma Substitusi Vigenere Cipher 8 Bit",
      detail: "Jurnal Masyarakat Informatika, vol. 15, no. 1, May 2024 · with N. A. Karima, A. N. Aisyah, L. B. Handoko, R. R. Sani",
      href: "https://doi.org/10.14710/jmasif.15.1.60836",
    },
  ],
};

export type Project = {
  slug: string;
  title: string;
  short: string; // shown on hover
  summary: string; // top of the project page
  cover: "red" | "butter" | "marine";
  icon: "keys" | "mic" | "croc" | "heart";
  context?: string;
  year?: string;
  role?: string[];
  deliverables?: string[];
  website?: { label: string; href: string };
  stack?: string[];
  challenge?: string[];
  impact?: string[];
  images?: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "kotek",
    title: "Kotek",
    short: "A digital partner for learning Balinese gangsa.",
    summary:
      "A digital partner for learning Balinese gangsa. Kotek plays the other half of the kotekan in your own gangsa's sound, shows which bilah to hit next, and checks each strike.",
    cover: "red",
    icon: "keys",
    context: "Team project · Apple Developer Academy @ BINUS",
    year: "2026",
    role: ["UI/UX Designer"],
    deliverables: ["iOS app", "Sensor kit"],
    website: { label: "View on the App Store", href: "https://apps.apple.com/id/app/kotek/id6803080731" },
    stack: ["Swift", "SwiftUI", "AVFoundation", "Speech", "Foundation Models", "Core Bluetooth", "Supabase", "ESP32 + Arduino", "Figma", "Sketch", "Miro"],
    challenge: [
      "Kotekan needs two players: polos and sangsih only make the melody together.",
      "Many learners know their part but can't practise alone. Teachers aren't always around, and nothing is written down to take home.",
    ],
    impact: [
      "Partner playback in your own gangsa's sound, falling-note guidance and stroke feedback build confidence before rehearsal.",
      "Testers found it genuinely helpful: it shows them how to play, and the sensor confirms whether they hit the right keys.",
    ],
    images: [
      { src: "/projects/kotek/play.jpg", alt: "Kotek play screen with falling notes over the gangsa keys" },
      { src: "/projects/kotek/setup.jpg", alt: "Kotek setup screen for recording your gangsa" },
    ],
  },
  {
    slug: "healder",
    title: "Healder",
    short: "Daily reminders and emergency help for elders and their caregivers.",
    summary:
      "An iOS app that supports elders and caregivers with daily reminders and emergency assistance. Shipped to the App Store and submitted to Shippaton 2026.",
    cover: "red",
    icon: "heart",
    context: "Team project · Apple Developer Academy @ BINUS",
    year: "2026",
    role: ["iOS Developer"],
    deliverables: ["iOS app"],
    stack: ["Swift", "SwiftUI", "Supabase", "REST API", "Git/GitHub"],
    impact: ["Shipped to the App Store.", "Submitted to Shippaton 2026."],
  },
  {
    slug: "melodash",
    title: "Melodash",
    short: "A couch-multiplayer singing battle that scores how you feel a song.",
    summary:
      "A couch-multiplayer singing battle for the Mac that scores how you feel a song, not just whether you hit the notes. Live pitch tracking and a custom Core ML expression model run entirely on-device.",
    cover: "butter",
    icon: "mic",
    context: "Team project · Apple Developer Academy @ BINUS",
    year: "2026",
    role: [], // TODO: your role on Melodash
    deliverables: ["macOS app", "Custom ML model", "Marketing website"],
    website: { label: "Visit melodash.app", href: "https://www.melodash.app" },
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
    slug: "lian-lafaek",
    title: "Lian Lafaek",
    short: "Learn Tetun or English with Lafaek, the crocodile.",
    summary:
      "A Tetun–English learning app that helps Timorese users learn English and foreigners learn Tetun, built with User-Centred Design and user testing.",
    cover: "marine",
    icon: "croc",
    context: "Final year project · Universitas Dian Nuswantoro",
    year: "2025",
    role: ["iOS Developer"],
    deliverables: ["iOS app"],
    stack: ["Swift", "SwiftUI", "User-Centred Design", "User Acceptance Testing"],
  },
];
