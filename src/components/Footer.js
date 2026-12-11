import React from 'react';
import {NavLink} from "react-router-dom";

const Footer = () => {
    return (
        <footer className="text-sm flex flex-wrap gap-x-2 h-[90px] w-full justify-center lg:justify-evenly items-center shadow-md bg-vert text-white font-classic px-3 text-center">
            <span>Étienne Duménil © {new Date().getFullYear()}</span>
            <span aria-hidden="true">|</span>
            <NavLink to="/mentions-legales" className="underline hover:text-vertflashPale">
                Mentions légales et données personnelles
            </NavLink>
            <span aria-hidden="true">|</span>
            <span>Réalisé par François Chevalier</span>
        </footer>
    );
};

export default Footer;
