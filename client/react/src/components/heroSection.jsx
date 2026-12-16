import React from "react";

export default function Hero() {
    return (
        <section id="about" className="pt-6 pb-14">
            <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-paper-soft mb-4">
                Student Researcher &amp; Data Science Intern · Taylor Data Mine
            </p>
            <h1 className="text-[clamp(2.6rem,7vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] mb-4">
                Twidy Kwae
            </h1>
            <p className="inline-flex items-center gap-2 text-[13px] text-paper-soft mb-6">
                <span className="status-dot" aria-hidden="true" />
                CS @ Taylor University · AI &amp; Machine Learning · Data Science minor
            </p>
            <p className="text-[17px] leading-relaxed max-w-[560px] mb-7">
                I turn messy data into meaningful insights. I love talking about data science, machine
                learning, and research.
            </p>
            <div className="flex flex-wrap items-center gap-5 text-[14px]">
                <a
                    href="/my_resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium border-b border-paper pb-0.5 hover:opacity-60 transition-opacity duration-200"
                >
                    Download my resume <span aria-hidden="true">↓</span>
                </a>
                <a
                    href="mailto:twidykwae20@gmail.com"
                    className="text-paper-soft hover:text-paper transition-colors duration-200"
                >
                    let's chat →
                </a>
            </div>
        </section>
    );
}
