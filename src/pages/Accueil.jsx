import React from 'react';
import img from "../images";
import contenuAccueil from "../../content/accueil.json";
import { avecContenu, champ } from "../contenu/avecContenu";
import Texte from "../contenu/Texte";
import {NavLink} from "react-router-dom";
import SVGProtocol from "../assets/svg/checklist.svg";
import SVGTherapy from "../assets/svg/therapy.svg";
import SVGStudies from "../assets/svg/open-book.svg";
import SVGProximity from "../assets/svg/proximity.svg";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import Vague from "../components/Vague";

const chargerAccueil = () =>
    import("../../tina/__generated__/client").then(({ default: client }) =>
        client.queries.accueil({ relativePath: "accueil.json" }));

// Icône et couleur de chaque carte (le texte vient de content/accueil.json).
const styleRaisons = [
    {icone: SVGTherapy, fond: "bg-vert"},
    {icone: SVGProtocol, fond: "bg-vert"},
    {icone: SVGStudies, fond: "bg-vertflash"},
    {icone: SVGProximity, fond: "bg-vertflash"},
];

const Accueil = ({contenu}) => {
    return (
        <div className="flex flex-col pt-[90px] lg:pt-[125px]">
            <ScrollToTopOnMount/>

            {/*BANDEAU D'ACCUEIL : le poème d'Éluard reste le cœur de la page*/}
            <section className="relative min-h-[620px] lg:min-h-[640px] overflow-hidden flex">
                <img className="absolute inset-0 w-full h-full object-cover" {...img.randonneurcouple} sizes="100vw"
                     fetchpriority="high" decoding="async"
                     alt="deux randonneurs se tapent dans la main au sommet d’une montagne"/>
                <div className="absolute inset-0 bg-black/40"/>
                <div className="relative w-full flex flex-col items-center justify-center text-center px-6 pt-10 pb-16 lg:pb-20">
                    <span className="bg-orange text-white uppercase tracking-[0.2em] font-medium text-sm lg:text-base px-4 py-1 mb-6">
                        Bienvenue
                    </span>
                    <figure className="max-w-4xl">
                        <blockquote
                            className="poeme font-title italic text-white text-base lg:text-[22px] leading-relaxed drop-shadow-md grid gap-x-12 gap-y-0 md:grid-cols-2 md:text-left">
                            <p>
                                « La nuit n’est jamais complète.<br/>
                                Il y a toujours puisque je le dis,<br/>
                                Puisque je l’affirme,<br/>
                                Au bout du chagrin,<br/>
                                une fenêtre ouverte,<br/>
                                une fenêtre éclairée.<br/>
                                Il y a toujours un rêve qui veille,
                            </p>
                            <p>
                                Désir à combler,<br/>
                                faim à satisfaire,<br/>
                                un cœur généreux,<br/>
                                une main tendue,<br/>
                                une main ouverte,<br/>
                                des yeux attentifs,<br/>
                                une vie : la vie à se partager. »
                            </p>
                        </blockquote>
                        <figcaption className="mt-4 text-white/90 text-sm drop-shadow">
                            Paul Éluard, extrait du recueil <cite>Derniers poèmes d’amour</cite> (écrit en 1951)
                        </figcaption>
                    </figure>
                    <h1 data-tina-field={champ(contenu, "titre")}
                        className="mt-8 text-white font-classic font-semibold text-sm lg:text-base uppercase tracking-wide drop-shadow">
                        {contenu.titre}
                    </h1>
                    <NavLink to="/methode" className="btn btn-menthe mt-6" data-tina-field={champ(contenu, "bouton")}>{contenu.bouton}</NavLink>
                </div>
                <Vague/>
            </section>

            {/*POURQUOI J'AIME ÊTRE THÉRAPEUTE EMDR*/}
            <section className="container mx-auto max-w-6xl px-4 pt-10 lg:pt-14">
                <h2 className="titre-section titre-centre mb-10" data-tina-field={champ(contenu, "raisonsTitre")}>{contenu.raisonsTitre}</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    {contenu.raisons.map((r, i) => (
                        <div key={i} className="carte flex flex-col sm:flex-row gap-5 items-start">
                            <div className={`shrink-0 flex items-center justify-center h-16 w-16 rounded-full ${styleRaisons[i % 4].fond}`}>
                                <img src={styleRaisons[i % 4].icone} alt="" aria-hidden="true" className="h-9 w-9"/>
                            </div>
                            <div>
                                <h3 className="carte-titre mb-2" data-tina-field={champ(r, "titre")}>{r.titre}</h3>
                                <Texte contenu={r.texte} data-tina-field={champ(r, "texte")}/>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/*CONTENU*/}
            <section className="container mx-auto max-w-6xl px-4 pt-14 lg:pt-16">
                <h2 className="titre-section mb-5" data-tina-field={champ(contenu.souffrir, "titre")}>{contenu.souffrir.titre}</h2>
                <Texte contenu={contenu.souffrir.intro} className="mb-6" gras="font-semibold text-vert"
                       data-tina-field={champ(contenu.souffrir, "intro")}/>

                <div className="grid gap-8">
                    <div className="flex flex-col-reverse lg:flex-row items-center gap-6">
                        <Texte contenu={contenu.souffrir.soleil} gras="font-semibold text-vert"
                               data-tina-field={champ(contenu.souffrir, "soleil")}/>
                        <img {...img.soleillacgele} loading="lazy" decoding="async" className="w-full lg:w-auto lg:h-[200px] rounded-[10px] object-cover"
                             alt="soleil au-dessus d'un lac gelé avec un enfant qui joue"/>
                    </div>
                    <div className="flex flex-col lg:flex-row items-center gap-6">
                        <img {...img.sherpa} loading="lazy" decoding="async" className="w-full lg:w-auto lg:h-[200px] rounded-[10px] object-cover"
                             alt="sherpas qui portent des sacs en haute montagne"/>
                        <Texte contenu={contenu.souffrir.sherpa} gras="font-semibold text-vert"
                               data-tina-field={champ(contenu.souffrir, "sherpa")}/>
                    </div>
                </div>

                <h2 className="titre-section mt-14 mb-5" data-tina-field={champ(contenu.ressources, "titre")}>{contenu.ressources.titre}</h2>
                <Texte contenu={contenu.ressources.texte} className="mb-6" data-tina-field={champ(contenu.ressources, "texte")}/>
                <div className="encadre">
                    <h3 className="sous-titre mb-2" data-tina-field={champ(contenu.ressources, "exempleTitre")}>{contenu.ressources.exempleTitre}</h3>
                    <Texte contenu={contenu.ressources.exemple} data-tina-field={champ(contenu.ressources, "exemple")}/>
                </div>

                <h2 className="titre-section mt-14 mb-5" data-tina-field={champ(contenu.psychanalyse, "titre")}>{contenu.psychanalyse.titre}</h2>
                <Texte contenu={contenu.psychanalyse.texte} data-tina-field={champ(contenu.psychanalyse, "texte")}/>
            </section>

            {/*À PROPOS*/}
            <section className="bg-orangePale mt-16 lg:mt-20 py-14 lg:py-16">
                <div className="container mx-auto max-w-6xl px-4">
                    <h2 className="titre-section mb-6" data-tina-field={champ(contenu.apropos, "titre")}>{contenu.apropos.titre}</h2>
                    <Texte contenu={contenu.apropos.texte} className="mb-8" gras="font-semibold text-bleu"
                           data-tina-field={champ(contenu.apropos, "texte")}/>
                    <a className="btn btn-canard" href="https://www.psy95.paris" rel="noopener noreferrer"
                       target="_blank" data-tina-field={champ(contenu.apropos, "bouton")}>
                        {contenu.apropos.bouton}
                    </a>
                </div>
            </section>
        </div>
    );
};

export default avecContenu(Accueil, "accueil", contenuAccueil, chargerAccueil);
