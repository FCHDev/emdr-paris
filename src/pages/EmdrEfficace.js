import React from 'react';
import imageEfficace from "../assets/images/borddefalaise.jpeg";
import accessSVG from "../assets/svg/access.svg";
import stimulateSVG from "../assets/svg/energy-drink.svg";
import linkSVG from "../assets/svg/link.svg";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";

const EmdrEfficace = () => {
    return (
        <div className="flex flex-col pt-[90px] lg:pt-[125px]">
            <ScrollToTopOnMount />

            <PageHero image={imageEfficace} alt="paysage de montagne">Pourquoi l’EMDR est-il efficace ?</PageHero>

            <div className="container mx-auto max-w-6xl flex font-classic mt-4">
                <div className="w-full px-4 flex flex-col">
                    <h2 className="titre-section mt-12 mb-5">
                        Comment fonctionne l’EMDR ?
                    </h2>
                    <p className="pb-3">
                        L’originalité du protocole EMDR est de faire simple avec ce qui est compliqué (un
                        traumatisme). <br/>
                        <span className="font-semibold underline">3 grandes actions</span> vont être mises en place :
                    </p>

                    <div className="grid gap-6 md:grid-cols-3 my-8">
                        {[
                            {titre: "Accéder", icone: accessSVG, fond: "bg-orange",
                                texte: "…au présent à un souvenir (c’est toujours au présent que l’on souffre du passé). C'est « le désir de changement du patient »."},
                            {titre: "Stimuler", icone: stimulateSVG, fond: "bg-vert",
                                texte: "…le système de traitement de l’information dans le cerveau."},
                            {titre: "Faire se lier", icone: linkSVG, fond: "bg-vertflash",
                                texte: "…avec d’autres informations adaptées une expérience isolée que l’on va retraiter."},
                        ].map((c) => (
                            <div key={c.titre} className="carte text-center">
                                <div className={`mx-auto mb-4 flex items-center justify-center h-20 w-20 rounded-full ${c.fond}`}>
                                    <img src={c.icone} alt="" aria-hidden="true" className="h-11 w-11"/>
                                </div>
                                <h3 className="carte-titre mb-2">{c.titre}</h3>
                                <p>{c.texte}</p>
                            </div>
                        ))}
                    </div>

                    <p className="pb-3">
                        Notre porte d’entrée sera alors ce que souhaite travailler le patient (cible/situation
                        initiale). <br/>
                        <span className="font-semibold underline">3 temps du traitement</span> qui doivent tous être abordés :
                    </p>
                    <div className="pb-3 flex items-center">
                        <div
                            className="bg-vert text-white font-semibold rounded-full flex justify-center items-center min-w-[30px] h-[30px] mr-2">1
                        </div>
                        <div>
                            Au <span className="font-semibold">présent</span> : élaboration de la problématique actuelle
                            et de ses déclencheurs.
                        </div>
                    </div>
                    <div className="pb-3 flex items-center">
                        <div
                            className="bg-vert text-white font-semibold rounded-full flex justify-center items-center min-w-[30px] h-[30px] mr-2">2
                        </div>
                        <div>
                            Puis nous allons dans le <span className="font-semibold">passé</span> : identification
                            du <span className="font-semibold underline">souvenir-source</span> c’est-à-dire
                            l’expérience la plus ancienne qui a créé les fondations de la
                            problématique actuelle : <span className="italic">«
                            quand avez-vous vécu cela pour la première fois ? »</span>.
                        </div>
                    </div>
                    <div className="pb-3 flex items-center">
                        <div
                            className="bg-vert text-white font-semibold rounded-full flex justify-center items-center min-w-[30px] h-[30px] mr-2">3
                        </div>
                        <div>
                            Et enfin nous allons dans le <span className="font-semibold">futur</span> avec l’élaboration
                            des scénarii du futur (à chaque déclencheur du présent correspondra un scénario du futur
                            espéré).
                        </div>
                    </div>
                    <p className="pb-3">
                        Nous voyons ici à quel point la thérapie EMDR apporte un souci particulier à retraiter
                        l’ensemble de l’expérience traumatique. L’idée est que les résultats puissent être complets et
                        surtout durables dans le temps.
                    </p>
                </div>
            </div>

        </div>
    );
};

export default EmdrEfficace;