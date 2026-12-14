import React from 'react';
import {NavLink, useLocation} from "react-router-dom";

// Encadré "Prendre rendez-vous" affiché en bas de chaque page (sauf Contact et Mentions légales).
const pagesSansBloc = ["/contact", "/mentions-legales"];

const BlocRdv = () => {
    const {pathname} = useLocation();
    if (pagesSansBloc.includes(pathname.replace(/\/+$/, ""))) return null;

    return (
        <section className="container mx-auto max-w-6xl px-4 my-16 lg:my-20">
            <div className="bg-vert text-white rounded-[10px] px-6 py-10 lg:px-[60px] lg:py-[45px]">
                <h2 className="font-title font-bold text-[26px] lg:text-[30px] leading-tight mb-6">
                    Prendre rendez-vous : échangeons de vive voix !
                </h2>
                <p className="mb-3">
                    La prise de RDV par email vous permet, si vous le souhaitez, d’exposer le contexte de votre
                    demande de consultation.
                </p>
                <p className="mb-3 font-semibold">
                    Il est important pour moi de pouvoir échanger de vive voix avec vous afin de fixer un premier RDV.
                </p>
                <p className="mb-8">
                    C’est pourquoi je vous invite à me joindre prioritairement par téléphone. Je ne réponds pas au
                    téléphone pendant mes consultations. Laissez-moi un message vocal et je vous rappellerai au plus vite.
                </p>
                <div className="flex flex-wrap gap-3">
                    <a href="tel:+33633544582" className="btn btn-blanc">06 33 54 45 82</a>
                    <NavLink to="/contact" className="btn btn-voile">Écrire un message</NavLink>
                </div>
            </div>
        </section>
    );
};

export default BlocRdv;
