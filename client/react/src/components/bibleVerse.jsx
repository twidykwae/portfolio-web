import React from "react";

export default function BibleVerse() {
  return (
    <section className="bg-ink text-paper">
      <div className="max-w-[900px] mx-auto px-6 pb-4">
        <blockquote className="max-w-[620px]">
          <p className="font-display italic text-[1.45rem] leading-[1.4] font-normal text-pretty">
            "Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own."
          </p>
          <footer className="mt-3 font-mono text-[0.7rem] tracking-[0.04em] text-paper-soft">Matthew 6:34</footer>
        </blockquote>
      </div>
    </section>
  );
}
