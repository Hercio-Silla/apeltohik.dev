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
  photo: "/about/hercio-portrait.jpg",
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

export type Device = "iphone" | "ipad" | "mac";

export type Project = {
  slug: string;
  title: string;
  short: string; // shown on hover
  summary: string; // top of the project page
  cover: "red" | "butter" | "marine"; // fallback colour when there is no image
  coverImage?: string; // tall 3:4 image for the project card
  icon: "keys" | "mic" | "croc" | "heart";
  context?: string;
  year?: string;
  role?: string[];
  deliverables?: string[];
  links?: { label: string; href: string }[]; // first one is the red button
  stack?: string[];
  challenge?: string[];
  impact?: string[];
  device?: Device; // frame used for the screenshots
  images?: { src: string; alt: string; w: number; h: number }[];
};

export const projects: Project[] = [
  {
    slug: "kotek",
    coverImage: "/projects/kotek/cover.jpg",
    title: "Kotek",
    short: "A digital partner for learning Balinese gangsa.",
    summary:
      "A digital partner for learning Balinese gangsa. Kotek plays the other half of the kotekan in your own gangsa's sound, shows which bilah to hit next, and checks each strike.",
    cover: "red",
    icon: "keys",
    context: "Team project · Apple Developer Academy @ BINUS",
    year: "2026",
    role: ["UI/UX Designer"],
    deliverables: ["iOS & iPadOS app", "Sensor kit"],
    links: [
      { label: "View on the App Store", href: "https://apps.apple.com/id/app/kotek/id6803080731" },
      { label: "kotek.app", href: "https://www.kotek.app" },
    ],
    stack: ["Swift", "SwiftUI", "AVFoundation", "Speech", "Foundation Models", "Core Bluetooth", "Supabase", "ESP32 + Arduino", "Figma", "Sketch", "Miro"],
    challenge: [
      "Kotekan needs two players: polos and sangsih only make the melody together.",
      "Many learners know their part but can't practise alone. Teachers aren't always around, and nothing is written down to take home.",
    ],
    impact: [
      "Partner playback in your own gangsa's sound, falling-note guidance and stroke feedback build confidence before rehearsal.",
      "Testers found it genuinely helpful: it shows them how to play, and the sensor confirms whether they hit the right keys.",
    ],
    device: "ipad",
    images: [
      { src: "/projects/kotek/play.jpg", alt: "Kotek play screen with falling notes over the gangsa keys", w: 1600, h: 1051 },
      { src: "/projects/kotek/setup.jpg", alt: "Kotek setup screen for recording your gangsa", w: 1600, h: 1051 },
    ],
  },
  {
    slug: "healder",
    coverImage: "/projects/healder/cover.jpg",
    title: "Healder",
    short: "Connects parents and their children to manage health reminders and stay in touch through video calls.",
    summary:
      "An iOS app that connects elderly parents with their children. Families manage health reminders together, stay in touch through video calls, and elders get help fast in an emergency.",
    cover: "red",
    icon: "heart",
    context: "Team project · Apple Developer Academy @ BINUS",
    year: "2026",
    role: ["iOS Developer"],
    deliverables: ["iOS app"],
    links: [
      { label: "View on the App Store", href: "https://apps.apple.com/id/app/healder/id6777429044" },
      { label: "healder.my.id", href: "https://healder.my.id" },
    ],
    stack: ["Swift", "SwiftUI", "Combine", "Agora (video calls)", "CallKit", "PushKit", "User Notifications", "AVFoundation", "PhotosUI", "Supabase", "REST API"],
    challenge: ["Empower elders with physical limitations to manage their own safety during emergencies, independently."],
    impact: [
      "Testers said their parents need an app like this.",
      "Their top request was a watchOS version, which is next on our list.",
      "Shipped to the App Store and submitted to Shippaton 2026.",
    ],
    device: "iphone",
    images: [
      { src: "/projects/healder/1.jpg", alt: "Healder onboarding: choose Elder or Children/Caregiver", w: 600, h: 1304 },
      { src: "/projects/healder/2.jpg", alt: "Healder daily reminders with the SOS button", w: 600, h: 1304 },
      { src: "/projects/healder/3.jpg", alt: "Healder profile: emergency call allowance and caregiver code", w: 600, h: 1304 },
    ],
  },
  {
    slug: "melodash",
    coverImage: "/projects/melodash/cover.jpg",
    title: "Melodash",
    short: "A karaoke battle that scores how well your face matches the feeling of the song.",
    summary:
      "A couch-multiplayer karaoke battle for the Mac. It combines real-time camera processing, Vision face tracking and a Core ML classifier to score how well a singer's expressions match the emotion of the song, alongside their pitch.",
    cover: "butter",
    icon: "mic",
    context: "Team project · Apple Developer Academy @ BINUS",
    year: "2026",
    role: ["UI/UX Designer"],
    deliverables: ["macOS app"],
    links: [{ label: "Download from melodash.app", href: "https://www.melodash.app" }],
    stack: ["Swift", "Xcode", "SwiftUI", "SwiftData", "AVFoundation", "MusicKit", "Core ML", "Vision", "Accelerate"],
    challenge: [
      "Karaoke is a staple of every friends' meet-up, but just singing gets boring fast.",
      "So we made the face part of the game: players match their expressions to the mood of the song they pick, get a score when it ends, and climb a leaderboard.",
    ],
    impact: [
      "Hangouts turn more fun and competitive.",
      "A flat karaoke session becomes a cheerful battle between friends.",
    ],
    device: "mac",
    images: [
      { src: "/projects/melodash/1.jpg", alt: "Melodash title screen in a spaceship cockpit", w: 1600, h: 998 },
      { src: "/projects/melodash/2.jpg", alt: "Melodash player setup: choose your avatar", w: 1600, h: 995 },
      { src: "/projects/melodash/3.jpg", alt: "Melodash song browser: It's time to shine", w: 1600, h: 991 },
    ],
  },
  {
    slug: "lafaek",
    coverImage: "/projects/lafaek/cover.jpg",
    title: "Lafaek",
    short: "Helps Timorese learn and practise English words and phrases through Tetun, and the other way round.",
    summary:
      "An iOS app for learning practical, everyday English through Tetun, and Tetun through English. Lessons, flashcards with audio and quick practice quizzes, guided by Lafaek the crocodile.",
    cover: "marine",
    icon: "croc",
    context: "Solo project",
    year: "2026",
    role: ["iOS Developer", "UI/UX Designer"],
    deliverables: ["iOS app"],
    links: [{ label: "Try it on TestFlight", href: "https://testflight.apple.com/join/QVH5Snqj" }],
    stack: ["Swift", "SwiftUI", "SwiftData", "Combine", "AVFoundation", "MVVM"],
    challenge: [
      "Tetun speakers have few ways to learn English built around Tetun, especially practical everyday words and expressions.",
      "Beginner Tetun learners face the same gap the other way round.",
    ],
    impact: [
      "Testers showed they could actually learn English or Tetun this way.",
      "They found it helpful because they learn through a language they already know: Tetun.",
    ],
    device: "iphone",
    images: [
      { src: "/projects/lafaek/1.jpg", alt: "Lafaek flashcard: husband, with a Listen button", w: 600, h: 1304 },
      { src: "/projects/lafaek/2.jpg", alt: "Lafaek lessons path: Greetings, Introductions, Family", w: 600, h: 1304 },
      { src: "/projects/lafaek/3.jpg", alt: "Lafaek practice quiz in Tetun", w: 600, h: 1304 },
    ],
  },
];
