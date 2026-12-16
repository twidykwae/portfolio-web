import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

const THEME_TRANSITION_MS = 280;

const sectionLinks = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "research", label: "Research" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Connect" },
];

const routeLinks = [
    { to: "/photography", label: "Photography" },
];

export default function NavBar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef(null);
    const location = useLocation();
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

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        };
        if (isMenuOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isMenuOpen]);

    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === "Escape" && isMenuOpen) setIsMenuOpen(false);
        };
        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, [isMenuOpen]);

    const handleNavClick = (e, sectionId) => {
        e.preventDefault();
        setIsMenuOpen(false);
        if (location.pathname !== "/") {
            window.location.href = `/#${sectionId}`;
            return;
        }
        const element = document.getElementById(sectionId);
        if (!element) return;

        const offset = 64;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReducedMotion) {
            window.scrollTo({ top: offsetPosition, behavior: "auto" });
            return;
        }

        const startPosition = window.pageYOffset;
        const distance = offsetPosition - startPosition;
        const duration = 800;
        let start = null;

        const animateScroll = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const percentage = Math.min(progress / duration, 1);
            const ease = 1 - Math.pow(1 - percentage, 3);
            window.scrollTo(0, startPosition + distance * ease);
            if (progress < duration) requestAnimationFrame(animateScroll);
        };
        requestAnimationFrame(animateScroll);
    };

    const linkBase =
        "font-mono text-[0.7rem] tracking-[0.08em] uppercase text-paper-soft hover:text-paper transition-colors duration-200 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2";

    const ThemeToggle = (
        <button
            onClick={toggleTheme}
            className="text-paper-soft hover:text-paper transition-colors duration-200 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 rounded-full p-1"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        >
            {theme === "dark" ? (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
            ) : (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 4.75a.75.75 0 01.75-.75h.5a.75.75 0 010 1.5h-.5A.75.75 0 0112 4.75zM12 18.75a.75.75 0 01.75-.75h.5a.75.75 0 010 1.5h-.5a.75.75 0 01-.75-.75zM4.75 12a.75.75 0 01-.75-.75v-.5a.75.75 0 011.5 0v.5A.75.75 0 014.75 12zM18.75 12a.75.75 0 01-.75-.75v-.5a.75.75 0 011.5 0v.5a.75.75 0 01-.75.75zM6.47 6.47a.75.75 0 01-1.06-1.06l.35-.35a.75.75 0 011.06 1.06l-.35.35zM17.18 17.18a.75.75 0 01-1.06-1.06l.35-.35a.75.75 0 011.06 1.06l-.35.35zM17.53 6.47a.75.75 0 01-1.06 0l-.35-.35a.75.75 0 011.06-1.06l.35.35a.75.75 0 010 1.06zM6.82 17.18a.75.75 0 01-1.06 0l-.35-.35a.75.75 0 011.06-1.06l.35.35a.75.75 0 010 1.06zM12 7a5 5 0 100 10 5 5 0 000-10z" />
                </svg>
            )}
        </button>
    );

    return (
        <nav className="sticky top-0 z-50 bg-ink border-b border-divider">
            <div ref={menuRef} className="relative max-w-[900px] mx-auto">
                <div className="flex items-center justify-between gap-3 px-6 py-4">
                    <Link
                        to="/"
                        aria-label="Twidy Kwae, home"
                        className="font-display text-[1.05rem] font-semibold text-paper focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                    >
                        Twidy Kwae
                    </Link>

                    {/* Desktop inline links */}
                    <div className="hidden md:flex items-center gap-6 ml-auto mr-2">
                        {sectionLinks.map((link) => (
                            <a
                                key={link.id}
                                href={`/#${link.id}`}
                                className={linkBase}
                                onClick={(e) => handleNavClick(e, link.id)}
                            >
                                {link.label}
                            </a>
                        ))}
                        {routeLinks.map((link) => (
                            <Link key={link.to} to={link.to} className={linkBase}>
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                        {ThemeToggle}
                        {/* Mobile hamburger */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden flex flex-col items-end gap-1.5 p-1.5 rounded-full text-paper-soft hover:text-paper transition-colors duration-200 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={isMenuOpen}
                            aria-controls="primary-menu"
                        >
                            <span className={`block w-4 h-px bg-current transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                            <span className={`block w-4 h-px bg-current transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""}`} />
                            <span className={`block w-4 h-px bg-current transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
                        </button>
                    </div>
                </div>

                {/* Mobile dropdown */}
                {isMenuOpen && (
                    <div
                        id="primary-menu"
                        role="menu"
                        className="md:hidden absolute right-6 top-14 w-52 bg-ink-deep border border-divider rounded-[4px] z-50 py-2"
                    >
                        {sectionLinks.map((link) => (
                            <a
                                key={link.id}
                                href={`/#${link.id}`}
                                role="menuitem"
                                className="block px-4 py-2 font-mono text-[0.72rem] tracking-[0.08em] uppercase text-paper-soft hover:bg-divider-soft hover:text-paper transition-colors duration-200 focus:outline-none focus-visible:bg-divider focus-visible:text-accent"
                                onClick={(e) => handleNavClick(e, link.id)}
                            >
                                {link.label}
                            </a>
                        ))}
                        {routeLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                role="menuitem"
                                className="block px-4 py-2 font-mono text-[0.72rem] tracking-[0.08em] uppercase text-paper-soft hover:bg-divider-soft hover:text-paper transition-colors duration-200 focus:outline-none focus-visible:bg-divider focus-visible:text-accent"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
}
