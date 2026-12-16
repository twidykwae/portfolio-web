import React from "react";

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-divider px-6 py-7 text-center font-mono text-[0.68rem] tracking-[0.05em] text-paper-soft">
      Twidy Kelvin Kwae · Taylor University · {new Date().getFullYear()}
    </footer>
  );
}
