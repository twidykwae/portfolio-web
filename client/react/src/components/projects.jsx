import React from "react";
import { Section } from "./section.jsx";

const projects = [
    {
        name: "Fragrance Family Prediction",
        tag: "Machine Learning",
        tags: ["Python", "pandas", "scikit-learn"],
        description: "Can a perfume's notes alone reveal its family? Merged 34,565 perfumes from Parfumo and Fragrantica into a leakage-safe set of 17,858 and encoded 2,929 notes. Middle notes carry the most signal, and a simple linear model ties a neural net at about 84% accuracy, 2.7x a random guess.",
        image: "/fragrance-model-comparison.png",
        links: [
            { label: "report", href: "/reports/fragrance-families-report.pdf" },
            { label: "code", href: "https://github.com/twidykwae/fragrance-prediction" },
        ],
    },
    {
        name: "Customer Churn Prediction",
        tag: "Machine Learning",
        tags: ["Python", "XGBoost", "scikit-learn"],
        description: "Tuned and compared six models on validation AUC to predict which customers will leave. An engineered Days Late feature lifted XGBoost to 0.948 AUC.",
        image: "/churn-days-late.png",
        links: [{ label: "code", href: "https://github.com/twidykwae/customer-churn" }],
    },
    {
        name: "NBA Win Probability Prediction",
        tag: "Machine Learning",
        tags: ["Python", "Logistic Regression", "Streamlit"],
        description: "A logistic regression classifier that estimates NBA win probabilities on the 2025/26 season, reaching 95% accuracy and 94% recall.",
        image: "/Screenshot 2025-12-28 234408.png",
        links: [{ label: "code", href: "https://github.com/twidykwae/nba-win-probability-predictor" }],
    },
    {
        name: "Three-Point Evolution",
        tag: "Data Analysis",
        tags: ["Python", "pandas", "Bokeh"],
        description: "47 seasons of NBA data tracing how the three-point shot reshaped the game, and where the Warriors pulled ahead of the league.",
        image: "/three-point-trend.png",
        links: [{ label: "code", href: "https://github.com/twidykwae/NBA_three_point" }],
    },
    {
        name: "AI Battleship Player",
        tag: "Game AI",
        tags: ["C++", "Monte Carlo"],
        description: "A game AI using probabilistic targeting and Monte Carlo simulation that wins 80% of games against competing agents.",
        image: "/Screenshot 2025-08-18 170553.png",
        links: [{ label: "code", href: "https://github.com/twidykwae/cpp-ai-battleship" }],
    },
    {
        name: "Common Lisp Expert System",
        tag: "Expert Systems",
        tags: ["Common Lisp"],
        description: "A rule-based expert system that proves logical goals with backward chaining and explains its reasoning step by step.",
        image: "/Screenshot 2026-02-22 031013.png",
        links: [{ label: "code", href: "https://github.com/Mach417/cos280-expert-system" }],
    },
];

const linkCls =
    "font-mono text-[0.78rem] text-paper-soft hover:text-accent underline decoration-divider underline-offset-4 hover:decoration-accent transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2";

export default function Projects() {
    return (
        <Section id="projects" title="Projects">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                    <article
                        key={index}
                        className="group flex flex-col border border-divider rounded-[4px] bg-ink-deep overflow-hidden transition-colors duration-200 hover:border-accent"
                    >
                        {project.image && (
                            <a
                                href={project.links[0].href}
                                target="_blank"
                                rel="noopener noreferrer"
                                tabIndex={-1}
                                aria-hidden="true"
                                className="block h-44 overflow-hidden border-b border-divider"
                            >
                                <img
                                    src={project.image}
                                    alt=""
                                    className="w-full h-full object-cover bg-white transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                    loading="lazy"
                                />
                            </a>
                        )}
                        <div className="p-7 flex flex-col flex-1">
                            <div className="font-mono text-[0.68rem] tracking-[0.1em] uppercase text-accent mb-2.5">
                                {project.tag}
                            </div>
                            <div className="flex items-baseline justify-between gap-3 mb-3">
                                <h3 className="font-display text-[1.2rem] font-medium leading-snug">
                                    {project.name}
                                </h3>
                                <div className="flex items-baseline gap-1.5 shrink-0">
                                    {project.links.map((link, i) => (
                                        <React.Fragment key={link.label}>
                                            {i > 0 && <span className="text-paper-faint text-[0.78rem]">·</span>}
                                            <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                                                {link.label}
                                            </a>
                                        </React.Fragment>
                                    ))}
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {project.tags.map((t) => (
                                    <span
                                        key={t}
                                        className="font-mono text-[0.68rem] text-paper-soft border border-divider rounded-[3px] px-2 py-0.5"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                            <p className="text-[0.92rem] text-paper-dim leading-relaxed text-pretty">
                                {project.description}
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </Section>
    );
}
