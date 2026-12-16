import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const THEME_TRANSITION_MS = 280;

export default function NavBar() {
    const [theme, setTheme] = useState("light");

    useEffect(() => {
        const savedTheme = localStorage.getItem("site-theme");
        const initialTheme = savedTheme === "dark" ? "dark" : "light";
        setTheme(initialTheme);
        applyTheme(initialTheme);
    }, []);

    const applyTheme = (nextTheme) => {
        const root = document.documentElement;
        root.classList.remove("theme-light");
        if (nextTheme === "dark") {
            root.classList.add("theme-dark");
        } else {
            root.classList.remove("theme-dark");
        }
    };

    const toggleTheme = () => {
        const nextTheme = theme === "dark" ? "light" : "dark";
        const root = document.documentElement;
        root.classList.add("theme-transitioning");
        setTheme(nextTheme);
        localStorage.setItem("site-theme", nextTheme);
        applyTheme(nextTheme);
        window.setTimeout(() => {
            root.classList.remove("theme-transitioning");
        }, THEME_TRANSITION_MS + 40);
    };

    const linkCls =
        "text-[16px] text-paper hover:opacity-70 transition-opacity duration-200 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2";

    const sections = [
        { id: "experience", label: "experience" },
        { id: "projects", label: "projects" },
        { id: "contact", label: "connect" },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-ink">
            <div className="max-w-[960px] mx-auto flex items-center justify-between gap-6 px-6 sm:px-12 py-6">
            <Link to="/" className="text-[16px] font-semibold whitespace-nowrap hover:opacity-70 transition-opacity duration-200">
                Twidy Kwae
            </Link>
            <div className="flex items-center gap-3 sm:gap-8">
            <div className="hidden md:flex gap-8">
                {sections.map((sec) => (
                    <a key={sec.id} href={`/#${sec.id}`} className={linkCls}>{sec.label}</a>
                ))}
            </div>
            <div className="flex gap-4 sm:gap-8">
                <Link to="/photography" className={linkCls}>photography</Link>
                <a href="/my_resume.pdf" target="_blank" rel="noopener noreferrer" className={linkCls}>resume</a>
            </div>
            <button
                onClick={toggleTheme}
                className="p-2 text-paper hover:opacity-70 transition-opacity duration-200 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-full"
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    {theme === "dark" ? (
                        <>
                            <circle cx="12" cy="12" r="5" />
                            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                        </>
                    ) : (
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    )}
                </svg>
            </button>
            </div>
            </div>
        </nav>
    );
}
