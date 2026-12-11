import React from 'react';

// Bord inférieur en vague, comme sur psy95.paris.
// La couleur suit la classe text-* passée (blanc par défaut).
const Vague = ({className = "text-white"}) => (
    <svg
        className={`absolute bottom-0 left-0 w-full h-[28px] lg:h-[50px] ${className}`}
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        aria-hidden="true"
    >
        <path d="M0,38 C320,4 760,70 1100,30 C1260,12 1360,18 1440,26 L1440,60 L0,60 Z" fill="currentColor"/>
    </svg>
);

export default Vague;
