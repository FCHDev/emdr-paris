import React from 'react';
import {NavLink} from "react-router-dom";

const Footer = () => {
    return (
        <footer className="border-t border-gray-200 bg-white">
            <div className="container mx-auto px-4 py-6 flex flex-wrap justify-center gap-x-2 gap-y-1 text-[13px] text-gray-600 text-center">
                <span>Étienne Duménil © {new Date().getFullYear()}</span>
                <span aria-hidden="true">|</span>
                <NavLink to="/mentions-legales" className="hover:text-vert">
                    Mentions légales et données personnelles
                </NavLink>
                <span aria-hidden="true">|</span>
                <span>Réalisé par François Chevalier</span>
                <span className="basis-full">
                    Psychologue clinicien · N° RPPS 10008900598 · N° ADELI 75 93 3363 6
                </span>
            </div>
        </footer>
    );
};

export default Footer;
