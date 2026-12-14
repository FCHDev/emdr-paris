import React from "react";
import { NavLink } from "react-router-dom";

// Page affichée pour une adresse inexistante (servie avec un vrai code 404 par Netlify : build/404.html).
const PageIntrouvable = () => (
    <div className="flex flex-col pt-[90px] lg:pt-[125px]">
        <section className="container mx-auto max-w-3xl px-4 py-20 lg:py-28 text-center font-classic">
            <p className="text-orange font-semibold tracking-widest uppercase text-sm mb-4">Erreur 404</p>
            <h1 className="titre-section titre-centre mb-6">Cette page est introuvable</h1>
            <p className="mb-10">L’adresse saisie n’existe pas ou la page a été déplacée.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <NavLink to="/" className="btn btn-canard">Retour à l’accueil</NavLink>
                <NavLink to="/faq" className="btn btn-menthe">Questions fréquentes</NavLink>
            </div>
        </section>
    </div>
);

export default PageIntrouvable;
