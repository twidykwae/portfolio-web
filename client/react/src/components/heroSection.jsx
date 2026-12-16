import React from "react";
import { eyebrow, underlineLink } from "./section.jsx";

export default function Hero() {
    return (
        <section id="about" className="bg-ink text-paper">
            <div className="max-w-[900px] mx-auto px-6 pt-16 sm:pt-24 pb-12 sm:pb-16">
                <div>
                    <div>
                        <div className={`${eyebrow} mb-4`}>Computer Science · Taylor University</div>
                        <h1 className="font-display font-semibold text-[clamp(2.8rem,7vw,5rem)] leading-[1.05] tracking-[-0.02em] mb-5 text-balance">
                            Twidy Kelvin <em className="italic text-accent">Kwae</em>
                        </h1>
                        <div className="font-mono text-[0.8rem] tracking-[0.04em] text-paper-soft leading-[1.8] mb-6">
                            AI/ML Concentration &nbsp;·&nbsp; Data Science Minor
                        </div>
                        <p className="text-[1.05rem] max-w-[500px] text-paper-dim text-pretty">
                            I turn messy data into meaningful insights through data engineering,
                            machine learning, and AI.
                        </p>
                        <a href="/my_resume.pdf" target="_blank" rel="noopener noreferrer" className={`${underlineLink} mt-6`}>
                            Download my resume ↓
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
