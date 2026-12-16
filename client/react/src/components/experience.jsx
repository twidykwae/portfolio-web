import React, { useState } from "react";
import SectionHeading from "./sectionHeading.jsx";

const experiences = [
    {
        company: "Taylor Data Mine",
        partner: "with Aprize PBC",
        title: "Student Researcher & Data Science Intern",
        logo: "/logos/taylor.png",
        date: "Fall 2026 – Present",
        story:
            "I'm on a team of three led by Dr. Amish Mishra, working with Aprize PBC. We bring public financial data and other data sources into a shared sandbox, then test which ones actually add value to Aprize's nonprofit financial data products.",
        highlights: [
            "Ingest public financial data and other sources into a shared sandbox",
            "Present findings at weekly research meetings; the sources we recommend guide what Aprize builds next",
        ],
    },
    {
        company: "Aprize PBC",
        title: "Software Engineering Intern",
        logo: "/logos/aprize.png",
        date: "Summer 2026",
        story:
            "Aprize helps nonprofits understand their finances, and that means working with very large datasets. I spent the summer on the data side, making the pipeline faster and building tools clients use to read their numbers.",
        highlights: [
            "Built a Microsoft Fabric pipeline that moves 30M+ nonprofit financial records with parallel processing and automatic retries, running 5 to 15x faster",
            "Built Sankey diagrams, scatter plots, and automatic PDF reports so clients can spot trends in their data",
        ],
    },
    {
        company: "Taylor University Small Satellite Program",
        title: "Undergraduate Researcher · Advisor: Dr. Stefan Brandle",
        logo: "/logos/taylor.png",
        date: "Summer 2026",
        story:
            "Our team flew a CubeSat with a LEGO robotics payload. My part was getting its data back down to Earth and making the mission something people could follow live.",
        highlights: [
            "Built the pipeline that polls the satellite API over Iridium, decodes sensor packets, and stores readings in SQLite",
            "Built a real-time CesiumJS satellite tracker and live dashboard",
            "Co-authored a paper and presented a poster I designed at SSC26",
        ],
        link: { label: "Project record", href: "https://pillars.taylor.edu/cse-faculty-student-projects/1/" },
    },
    {
        company: "Taylor University Center for Innovation & Entrepreneurship",
        title: "Technology Specialist Intern",
        logo: "/logos/taylor.png",
        date: "Aug 2025 – Present",
        story:
            "I build the tools the CIE uses to run its programs, so leadership can see how things are going and students can find and sign up for events.",
        highlights: [
            "Built a live Zite dashboard so CIE leadership can check program metrics whenever they need them",
            "Launched the Founders Fellows Lunch website with self-updating session listings and event sign-up forms",
        ],
    },
    {
        company: "Taylor University Information Technology",
        title: "IT Student Supervisor",
        logo: "/logos/taylor.png",
        date: "Aug 2025 – Present",
        story:
            "I help keep campus tech running by training new technicians, supervising the student staff, and running the TeamDynamix help desk queue so requests reach the right person.",
        highlights: [],
    },
];

function Row({ item, defaultOpen }) {
    const [open, setOpen] = useState(defaultOpen);
    const id = `exp-${item.company.replace(/\W+/g, "-").toLowerCase()}`;
    return (
        <div className="border-b border-divider first:border-t">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls={id}
                className="group w-full flex items-start justify-between gap-4 py-5 text-left focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
                <div className="flex items-start gap-3 min-w-0">
                    <img
                        src={item.logo}
                        alt=""
                        aria-hidden="true"
                        className="w-5 h-5 mt-0.5 rounded-[3px] object-contain shrink-0"
                    />
                    <div className="min-w-0">
                        <p className="text-[15px] font-medium group-hover:opacity-70 transition-opacity duration-200">
                            {item.company}
                            {item.partner && <span className="text-paper-soft font-normal"> {item.partner}</span>}
                        </p>
                        <p className="text-[14px] text-paper-soft mt-0.5">{item.title}</p>
                        <p className="sm:hidden text-[13px] text-paper-faint mt-0.5">{item.date}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 shrink-0 pt-0.5">
                    <span className="hidden sm:inline text-[13px] text-paper-soft whitespace-nowrap">{item.date}</span>
                    <span
                        aria-hidden="true"
                        className={`text-paper-soft text-lg leading-none transition-transform duration-200 ${open ? "rotate-90" : ""}`}
                    >
                        ›
                    </span>
                </div>
            </button>
            <div
                id={id}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
                <div className="overflow-hidden">
                    <div className="pl-8 pb-6 max-w-[680px]">
                        <p className="text-[15px] leading-relaxed text-paper-dim">{item.story}</p>
                        {item.highlights.length > 0 && (
                            <ul className="mt-4 space-y-2">
                                {item.highlights.map((h) => (
                                    <li key={h} className="relative pl-5 text-[14px] text-paper-soft leading-relaxed">
                                        <span aria-hidden="true" className="absolute left-0 text-paper">•</span>
                                        {h}
                                    </li>
                                ))}
                            </ul>
                        )}
                        {item.link && (
                            <a
                                href={item.link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block mt-4 text-[13px] font-medium border-b border-paper pb-0.5 hover:opacity-60 transition-opacity duration-200"
                            >
                                {item.link.label} →
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function Experience() {
    return (
        <section id="experience" className="py-12">
            <SectionHeading>Experience</SectionHeading>
            {experiences.map((item, i) => (
                <Row key={item.company} item={item} defaultOpen={i === 0} />
            ))}
        </section>
    );
}
