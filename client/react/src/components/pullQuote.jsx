import React from "react";

export default function PullQuote() {
    return (
        <figure className="py-10 border-y border-divider my-4">
            <blockquote className="text-[clamp(1.25rem,2.6vw,1.6rem)] font-normal italic leading-snug tracking-[-0.01em] max-w-[680px]">
                "Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has
                enough trouble of its own."
            </blockquote>
            <figcaption className="mt-4 text-[12px] font-medium uppercase tracking-[0.08em] text-paper-soft">
                Matthew 6:34
            </figcaption>
        </figure>
    );
}
