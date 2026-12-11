import React from 'react';
import Vague from "./Vague";

// Bandeau photo des pages intérieures : photo éclaircie, titre centré, bas en vague.
const PageHero = ({image, alt = "", position = "center", children}) => (
    <section className="relative h-[240px] lg:h-[340px] overflow-hidden">
        <img
            className="absolute inset-0 w-full h-full object-cover"
            style={{objectPosition: position}}
            src={image}
            alt={alt}
        />
        <div className="absolute inset-0 bg-black/30"/>
        <div className="relative h-full flex items-center justify-center px-6 pb-6">
            <h1 className="max-w-4xl text-center text-white font-title font-bold text-3xl lg:text-[44px] leading-tight drop-shadow-md">
                {children}
            </h1>
        </div>
        <Vague/>
    </section>
);

export default PageHero;
