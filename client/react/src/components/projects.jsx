import React from "react";
import { Section } from "./section.jsx";

const projects = [
    {
        name: "Fragrance Family Prediction",
        tag: "Machine Learning",
        description: "Predicted a perfume's family (floral, fresh, oriental or woody) from its notes alone across 17,858 perfumes, comparing Logistic Regression, kNN and an MLP; the MLP reached 83.8% test accuracy, and middle notes proved the most predictive stage.",
        image: "/fragrance-model-comparison.png",
        link: "https://github.com/twidykwae/fragrance-prediction",
    },
    {
        name: "Customer Churn Prediction",
        tag: "Machine Learning",
        description: "Predicted churn probability for each customer by tuning and comparing six models (Decision Tree, Random Forest, XGBoost, kNN, Logistic Regression and MLP) on validation AUC; an engineered Days Late feature lifted XGBoost to 0.948 validation AUC.",
        image: "/churn-days-late.png",
        link: "https://github.com/twidykwae/customer-churn",
    },
    {
        name: "NBA Win Probability Prediction",
        tag: "Machine Learning",
        description: "Developed and evaluated a logistic regression classifier estimating NBA win probabilities on the 2025/26 dataset, achieving 95% prediction accuracy and 94% recall.",
        image: "/Screenshot 2025-12-28 234408.png",
        link: "https://github.com/twidykwae/nba-win-probability-predictor",
    },
    {
        name: "Three-Point Evolution",
        tag: "Data Analysis",
        description: "Analyzed 47 seasons of NBA data to trace how the three-point line reshaped the game, pairing statistical analysis with a narrative data-visualization walkthrough.",
        image: "/three-point-trend.png",
        link: "https://github.com/twidykwae/NBA_three_point",
    },
    {
        name: "AI Battleship Player",
        tag: "Game AI · C++",
        description: "Built a C++ game AI using probabilistic targeting and Monte Carlo simulation, achieving an 80% win rate against competing agents.",
        image: "/Screenshot 2025-08-18 170553.png",
        link: "https://www.github.com/twidykwae",
    },
    {
        name: "Common Lisp Expert System",
        tag: "Expert Systems · Lisp",
        description: "Implemented a rule-based expert system in Common Lisp using backward chaining inference to prove logical goals and generate step-by-step explanations of its reasoning.",
        image: "/Screenshot 2026-02-22 031013.png",
        link: "https://github.com/Mach417/cos280-expert-system",
    },
];

export default function Projects() {
    return (
        <Section id="projects" title="Projects">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                    <a
                        key={index}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block border border-divider rounded-[4px] bg-ink-deep overflow-hidden transition-colors duration-200 hover:border-accent focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
                    >
                        {project.image && (
                            <figure className="m-0 h-44 overflow-hidden border-b border-divider">
                                <img
                                    src={project.image}
                                    alt={`${project.name} screenshot`}
                                    className="w-full h-full object-cover bg-white transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                    loading="lazy"
                                />
                            </figure>
                        )}
                        <div className="p-7">
                            <div className="font-mono text-[0.68rem] tracking-[0.1em] uppercase text-accent mb-2.5">
                                {project.tag}
                            </div>
                            <h3 className="font-display text-[1.2rem] font-medium leading-snug mb-3">
                                {project.name}
                            </h3>
                            <p className="text-[0.92rem] text-paper-dim leading-relaxed text-pretty">
                                {project.description}
                            </p>
                            <span className="inline-block mt-4 font-mono text-[0.78rem] text-paper-soft group-hover:text-accent transition-colors duration-150">
                                View on GitHub →
                            </span>
                        </div>
                    </a>
                ))}
            </div>
        </Section>
    );
}
