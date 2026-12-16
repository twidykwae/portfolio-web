import React, { useState } from "react";
import { Section } from "./section.jsx";

const experiences = [
    {
        position: "Technology Specialist Intern",
        company: "Taylor University Center for Innovation & Entrepreneurship",
        logo: "/logos/taylor.png",
        location: "Upland, Indiana",
        duration: "August 2025 to Present",
        description: [
            "Built a live data dashboard on a Zite database, giving CIE leadership on-demand visibility into program metrics",
            "Launched a student outreach website for the CIE's Founders Fellows Lunch series with auto-updating session listings",
            "Used AI-assisted development and Zite to rapidly ship event registration forms, streamlining student sign-ups",
            "Provide technical troubleshooting and support for CIE staff, devices, and event technology"
        ]
    },
    {
        position: "IT Student Supervisor",
        company: "Taylor University Information Technology",
        logo: "/logos/taylor.png",
        location: "Upland, Indiana",
        duration: "August 2025 to Present",
        description: [
            "Supervise and coordinate the IT student staff, training new technicians and ensuring consistent, quality service",
            "Manage the help desk ticket queue in TeamDynamix (TDX), triaging, routing, and tracking requests to timely resolution",
            "Set up and configure faculty computers and troubleshoot hardware, software, network, and account issues across campus"
        ]
    },
    {
        position: "Software Engineering Intern",
        company: "Aprize PBC",
        logo: "/logos/aprize.png",
        location: "Upland, Indiana",
        duration: "June 2026 to August 2026",
        description: [
            "Developed a high-performance data pipeline processing 30M+ financial records with concurrent processing and cloud infrastructure on Microsoft Fabric, achieving 5 to 15x speed improvements and handling 200MB+ datasets with automatic retry and recovery",
            "Developed automated financial analysis tools with interactive visualizations (Sankey diagrams, scatter plots) and PDF reporting capabilities, enabling clients to identify trends and insights from large-scale organizational financial data"
        ]
    },
    {
        position: "Undergraduate Researcher",
        company: "Taylor University Computer Science and Engineering",
        logo: "/logos/taylor.png",
        location: "Upland, Indiana",
        duration: "June 2026 to July 2026",
        description: [
            "Developed a Python telemetry pipeline for a student CubeSat polling the NSL satellite API, decoding binary sensor packets and archiving to SQLite with public dashboard mirroring",
            "Created a CesiumJS satellite tracker; co-authored a published paper and presented findings at a conference"
        ]
    }
];

const research = [
    {
        pill: "October 2026",
        logo: "/logos/gloo.png",
        title: "Spoken language identification for sharing the gospel",
        meta: "Gloo Hackathon · Python / FastAPI · Meta MMS language ID",
        prose:
            "Built a speech recognition tool with my team that listens to a short recording of someone speaking, detects their language, and then provides the gospel in that language, so a person can hear it in the words they know best.",
        links: [
            { label: "Repository", href: "https://github.com/twidykwae/gloo-hackathon" }
        ]
    },
    {
        pill: "In progress · 2026",
        logo: "/logos/taylor.png",
        title: "Flight software for a student built CubeSat",
        meta: "Taylor University Computer Science and Engineering · undergraduate research",
        prose:
            "Contributing to a collaborative research publication by developing flight software for a student built CubeSat under faculty supervision, building the mission routines that handle onboard data and ground communication for a small satellite platform.",
        links: [
            { label: "Project record", href: "https://pillars.taylor.edu/cse-faculty-student-projects/1/" }
        ]
    },
    {
        pill: "March 2025",
        logo: "/logos/lightsys.png",
        title: "Speech recognition for the endangered Evenki language",
        meta: "LightSys Codeathon · Android / Kotlin · MFCC + DTW",
        prose:
            "Put a working speech recognizer in students' hands on Google Play and RuStore by building an MFCC and Dynamic Time Warping pipeline for an Android app that teaches Evenki, an endangered language spoken by indigenous communities across Russia and China.",
        links: [
            { label: "Repository", href: "https://github.com/twidykwae" }
        ]
    }
];

function Row({ id, open, onToggle, heading, sub, date, logo, children }) {
    return (
        <div className={`border-b border-divider first:border-t ${open ? "is-open" : ""}`}>
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={open}
                aria-controls={`${id}-body`}
                className="group w-full flex justify-between items-baseline gap-4 py-[22px] text-left focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
            >
                <span className="flex items-start gap-3">
                    {logo && (
                        <img
                            src={logo}
                            alt=""
                            aria-hidden="true"
                            className="w-5 h-5 mt-[3px] rounded-[3px] object-contain shrink-0"
                        />
                    )}
                <span className="flex flex-col gap-1">
                    <span className="font-mono text-[0.92rem] tracking-[0.04em] uppercase transition-colors duration-150 group-hover:text-accent">
                        {heading}
                    </span>
                    <span className="text-[0.9rem] text-paper-soft">{sub}</span>
                </span>
                </span>
                <span className="font-mono text-[0.72rem] text-paper-soft whitespace-nowrap pl-4 flex items-center">
                    {date}
                    <span
                        aria-hidden="true"
                        className={`inline-block ml-3 text-accent text-[1.1rem] transition-transform duration-200 ${open ? "rotate-90" : ""}`}
                    >
                        ›
                    </span>
                </span>
            </button>
            <div
                id={`${id}-body`}
                className="grid transition-[grid-template-rows] duration-300 ease-out"
                style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
            >
                <div className="overflow-hidden">
                    <div className="pb-7 max-w-[660px]">{children}</div>
                </div>
            </div>
        </div>
    );
}

function Bullets({ items }) {
    return (
        <ul className="list-none space-y-2.5">
            {items.map((line, i) => (
                <li key={i} className="relative pl-5 text-[0.93rem] text-paper-dim text-pretty before:content-['•'] before:absolute before:left-0 before:text-accent">
                    {line}
                </li>
            ))}
        </ul>
    );
}

function Accordion({ prefix, items, render }) {
    const [openIndex, setOpenIndex] = useState(0);
    return (
        <div>
            {items.map((item, i) =>
                render(item, i, {
                    id: `${prefix}-${i}`,
                    open: openIndex === i,
                    onToggle: () => setOpenIndex(openIndex === i ? -1 : i),
                })
            )}
        </div>
    );
}

export default function Experience() {
    return (
        <>
            <Section id="experience" title="Experience">
                <Accordion
                    prefix="exp"
                    items={experiences}
                    render={(item, i, row) => (
                        <Row
                            key={i}
                            {...row}
                            heading={item.company}
                            sub={`${item.position} · ${item.location}`}
                            date={item.duration}
                            logo={item.logo}
                        >
                            <Bullets items={item.description} />
                        </Row>
                    )}
                />
            </Section>

            <Section id="research" title="Research & Hackathons">
                <Accordion
                    prefix="res"
                    items={research}
                    render={(item, i, row) => (
                        <Row key={i} {...row} heading={item.title} sub={item.meta} date={item.pill} logo={item.logo}>
                            <p className="text-[0.97rem] text-paper-dim mb-4 text-pretty">{item.prose}</p>
                            <div className="flex flex-wrap gap-6">
                                {item.links.map((link, j) => (
                                    <a
                                        key={j}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-mono text-[0.82rem] text-accent border-b border-accent pb-0.5 hover:opacity-70 transition-opacity duration-150"
                                    >
                                        {link.label} →
                                    </a>
                                ))}
                            </div>
                        </Row>
                    )}
                />
            </Section>
        </>
    );
}
