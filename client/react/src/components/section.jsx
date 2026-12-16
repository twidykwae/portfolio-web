import React from "react";

export function Section({ id, title, children, className = "" }) {
    return (
        <section id={id} className={`bg-ink text-paper ${className}`}>
            <div className="max-w-[900px] mx-auto px-6 py-16 sm:py-20">
                {title && (
                    <h2 className="font-display text-[2rem] font-medium leading-tight mb-8 pb-4 border-b border-divider">
                        {title}
                    </h2>
                )}
                {children}
            </div>
        </section>
    );
}

export const eyebrow =
    "font-mono text-[0.7rem] tracking-[0.12em] uppercase text-accent";

export const underlineLink =
    "inline-flex items-center gap-1.5 font-mono text-[0.82rem] tracking-[0.02em] text-accent border-b border-accent pb-0.5 hover:opacity-70 transition-opacity duration-150 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4";
