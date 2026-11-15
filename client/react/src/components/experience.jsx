import React from "react";

const experiences = [
    {
        position: "Technology Specialist Intern",
        company: "Taylor University Center for Innovation & Entrepreneurship",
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
        title: "Speech recognition for the endangered Evenki language",
        meta: "LightSys Codeathon · Android / Kotlin · MFCC + DTW",
        prose:
            "Put a working speech recognizer in students' hands on Google Play and RuStore by building an MFCC and Dynamic Time Warping pipeline for an Android app that teaches Evenki, an endangered language spoken by indigenous communities across Russia and China.",
        links: [
            { label: "Repository", href: "https://github.com/twidykwae" }
        ]
    }
];

function TimelineDot() {
    return (
        <span
            aria-hidden="true"
            className="absolute left-[7px] md:left-1/2 top-1.5 md:top-2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-accent ring-4 ring-ink"
        />
    );
}

function DatePill({ children }) {
    return (
        <div className="pl-9 md:pl-0 md:pr-12 md:text-right mb-3 md:mb-0 md:pt-1">
            <span className="inline-block rounded-full border border-divider-soft px-3 py-1 text-xs sm:text-sm text-paper-soft tabular-nums font-light">
                {children}
            </span>
        </div>
    );
}

function TimelineList({ children }) {
    return (
        <ol className="relative mt-8 sm:mt-10">
            <span
                aria-hidden="true"
                className="absolute left-[7px] md:left-1/2 top-2 bottom-2 w-px bg-divider md:-translate-x-1/2"
            />
            {children}
        </ol>
    );
}

function ExperienceItem({ item }) {
    return (
        <li className="relative mb-8 sm:mb-10 md:grid md:grid-cols-2 md:gap-x-12 md:items-start">
            <TimelineDot />
            <DatePill>{item.duration}</DatePill>
            <div className="pl-9 md:pl-12">
                <div className="rounded-xl border border-divider bg-ink-deep p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-semibold text-paper leading-snug">
                        {item.position}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-paper-soft font-light">
                        {item.company} · {item.location}
                    </p>
                    <ul className="mt-4 text-sm sm:text-base leading-relaxed list-disc pl-5 space-y-2 text-paper-dim font-light marker:text-paper-faint">
                        {item.description.map((line, i) => (
                            <li key={i} className="text-pretty">{line}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </li>
    );
}

function ResearchItem({ item }) {
    return (
        <li className="relative mb-8 sm:mb-10 md:grid md:grid-cols-2 md:gap-x-12 md:items-start">
            <TimelineDot />
            <DatePill>{item.pill}</DatePill>
            <div className="pl-9 md:pl-12">
                <div className="rounded-xl border border-divider bg-ink-deep p-5 sm:p-6">
                    <h4 className="text-lg sm:text-xl font-semibold text-paper leading-snug text-balance">
                        {item.title}
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-paper-soft font-light">{item.meta}</p>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-paper-dim font-light text-pretty">
                        {item.prose}
                    </p>
                    {item.links.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                            {item.links.map((link, i) => (
                                <a
                                    key={i}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-paper hover:text-accent font-medium transition-colors duration-200 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 rounded-sm"
                                >
                                    {link.label}
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={1.75}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="w-3 h-3"
                                    >
                                        <path d="M7 17L17 7M9 7h8v8" />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </li>
    );
}

export default function Experience() {
    return (
        <section id="experience" className="bg-ink text-paper">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16">
                <h2 className="text-2xl sm:text-3xl font-bold text-paper">Experience</h2>

                <TimelineList>
                    {experiences.map((item, i) => (
                        <ExperienceItem key={i} item={item} />
                    ))}
                </TimelineList>

                <div id="research" className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-divider">
                    <h3 className="text-2xl sm:text-3xl font-bold text-paper">Research and Hackathons</h3>
                    <p className="mt-3 max-w-2xl text-sm sm:text-base text-paper-soft font-light leading-relaxed text-pretty">
                        Research and hackathon work outside the classroom, listed alongside my experience.
                    </p>

                    <TimelineList>
                        {research.map((item, i) => (
                            <ResearchItem key={i} item={item} />
                        ))}
                    </TimelineList>
                </div>
            </div>
        </section>
    );
}
