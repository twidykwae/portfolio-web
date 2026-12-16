import React from "react";
import SectionHeading from "./sectionHeading.jsx";

const projects = [
    {
        name: "Fragrance Family Prediction",
        image: "/projects/fragrance.svg",
        kind: "Machine learning · Course research",
        tags: ["Python", "pandas", "scikit-learn"],
        description:
            "Built an ML pipeline that predicts a perfume's family from its notes alone, trained on 17,858 perfumes. The MLP scored 83.8% test accuracy, Logistic Regression 83.1%, and kNN 74.5%.",
        links: [
            { label: "report", href: "/reports/fragrance-families-report.pdf" },
            { label: "code", href: "https://github.com/twidykwae/fragrance-prediction" },
        ],
    },
    {
        name: "Customer Churn Prediction",
        image: "/projects/churn.svg",
        kind: "Machine learning",
        tags: ["Python", "XGBoost", "scikit-learn"],
        description:
            "Built a churn pipeline that tunes six models, from decision trees to an MLP, on validation AUC, with XGBoost scoring best at 0.948 AUC.",
        links: [{ label: "code", href: "https://github.com/twidykwae/customer-churn" }],
    },
    {
        name: "Spoken Language Identification",
        image: "/projects/spoken.svg",
        kind: "Gloo Hackathon",
        tags: ["JavaScript", "Meta MMS"],
        description:
            "Built a speech app on Meta's MMS model that identifies 4,017 languages on-device and matches them to Global Recordings Network's 6,816-language catalog, so speakers hear audio in their own tongue.",
        links: [{ label: "code", href: "https://github.com/twidykwae/gloo-hackathon" }],
    },
    {
        name: "Learn Evenki",
        image: "/projects/evenki.svg",
        kind: "LightSys Code-a-Thon · On Google Play",
        tags: ["Kotlin", "Jetpack Compose", "TarsosDSP"],
        description:
            "Built an Android app that scores pronunciation of an endangered language with MFCC features and DTW alignment, shipped on Google Play and RuStore.",
        links: [{ label: "code", href: "https://github.com/twidykwae" }],
    },
    {
        name: "NBA Win Probability",
        image: "/projects/nba-win.svg",
        kind: "Sports analytics",
        tags: ["Python", "scikit-learn", "Streamlit"],
        description: "Trained a logistic regression model on NBA game data and served it in a Streamlit app, estimating 2025/26 win probabilities at 95% accuracy.",
        links: [{ label: "code", href: "https://github.com/twidykwae/nba-win-probability-predictor" }],
    },
    {
        name: "Three-Point Evolution",
        image: "/projects/three-point.svg",
        kind: "Data visualization",
        tags: ["Python", "pandas", "Bokeh"],
        description: "Analyzed 47 seasons of NBA data with pandas and built interactive Bokeh charts showing how the three-pointer reshaped the game.",
        links: [{ label: "code", href: "https://github.com/twidykwae/NBA_three_point" }],
    },
    {
        name: "AI Battleship Player",
        image: "/projects/battleship.svg",
        kind: "Game AI",
        tags: ["C++", "Monte Carlo"],
        description: "Built a C++ Battleship AI that uses probability-based targeting and learns opponents' shot patterns, winning 80% of games against other agents.",
        links: [{ label: "code", href: "https://github.com/twidykwae/cpp-ai-battleship" }],
    },
    {
        name: "Common Lisp Expert System",
        image: "/projects/lisp.svg",
        kind: "Expert systems",
        tags: ["Common Lisp"],
        description: "Built a rule-based expert system that proves goals with backward chaining and explains each step of its reasoning.",
        links: [{ label: "code", href: "https://github.com/Mach417/cos280-expert-system" }],
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-12">
            <SectionHeading>Projects</SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {projects.map((project) => (
                    <article
                        key={project.name}
                        className="flex flex-col border border-divider rounded-lg p-6 hover:border-paper-faint transition-colors duration-200"
                    >
                        <img
                            src={project.image}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            className="project-art w-full aspect-[320/140] rounded-md mb-5"
                        />
                        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-paper-soft mb-2">
                            {project.kind}
                        </p>
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                            <h3 className="text-[16px] font-semibold">{project.name}</h3>
                            {project.links.length > 0 && (
                                <div className="flex items-center gap-2 text-[13px]">
                                    {project.links.map((link, i) => (
                                        <React.Fragment key={link.label}>
                                            {i > 0 && <span className="text-paper-faint">·</span>}
                                            <a
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-paper-faint hover:text-paper transition-colors duration-200"
                                            >
                                                {link.label}
                                            </a>
                                        </React.Fragment>
                                    ))}
                                </div>
                            )}
                        </div>
                        <p className="text-[15px] leading-relaxed text-paper-dim mb-4 text-pretty">{project.description}</p>
                        <div className="flex flex-wrap gap-1.5 mt-auto">
                            {project.tags.map((t) => (
                                <span key={t} className="text-[12px] text-paper-soft bg-ink-deep px-2.5 py-0.5 rounded-full">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
