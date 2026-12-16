import React from "react";
import Hero from "../components/heroSection.jsx";
import Experience from "../components/experience.jsx";
import Projects from "../components/projects.jsx";
import PullQuote from "../components/pullQuote.jsx";
import Connect from "../components/connect.jsx";

export default function Home() {
  return (
    <main className="max-w-[960px] mx-auto px-6 sm:px-12">
      <Hero />
      <Experience />
      <Projects />
      <PullQuote />
      <Connect />
    </main>
  );
}
