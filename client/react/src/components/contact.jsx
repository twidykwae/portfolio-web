import React from "react";
import { Section } from "./section.jsx";

const EMAIL = "twidykwae20@gmail.com";
const GITHUB = "https://github.com/twidykwae";
const LINKEDIN = "https://www.linkedin.com/in/twidy-kelvin-kwae-0b577a331/";

const linkCls =
  "font-mono text-[0.82rem] tracking-[0.04em] border-b border-divider pb-1 transition-colors duration-150 hover:text-accent hover:border-accent focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4";

export default function Contact() {
  return (
    <Section id="contact" title="Connect">
      <p className="max-w-[620px] text-pretty">
        The fastest way to reach me is email. I'm always glad to talk about data science,
        machine learning, and research.
      </p>
      <div className="flex flex-wrap gap-7 mt-6">
        <a href={`mailto:${EMAIL}`} className={linkCls}>Email</a>
        <a href="/my_resume.pdf" target="_blank" rel="noopener noreferrer" className={linkCls}>Resume</a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={linkCls}>LinkedIn</a>
        <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={linkCls}>GitHub</a>
      </div>
    </Section>
  );
}
