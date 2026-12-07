import type { Metadata } from "next";
import Footer from "../_components/Footer";
import Header from "../_components/Header";
import ProjectGrid from "../_components/ProjectGrid";
import { projects } from "../_data/content";

export const metadata: Metadata = {
  title: "Projects — Hercio",
  description: "iOS apps and product design work by Hercio.",
};

export default function ProjectsPage() {
  return (
    <div className="page">
      <Header />
      <main className="work">
        <h1 className="page-title">Projects</h1>
        <p className="page-sub">Apps I&apos;ve designed and built, solo and with my teams.</p>
        <ProjectGrid items={projects} />
      </main>
      <Footer />
    </div>
  );
}
