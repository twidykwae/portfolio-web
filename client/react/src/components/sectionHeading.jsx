import React from "react";

export default function SectionHeading({ children, note }) {
    return (
        <div className="mb-6">
            <h2 className="text-[1.3rem] font-semibold">{children}</h2>
            {note && <p className="text-[15px] text-paper-soft mt-2 max-w-[560px]">{note}</p>}
        </div>
    );
}
