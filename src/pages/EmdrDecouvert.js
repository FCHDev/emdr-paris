import React from 'react';
import imageDecouvert from "../assets/images/foretverte.jpg"
import francineShapiro from "../assets/images/francine.jpg"
import cerclePsy from "../assets/images/cerclePsy.jpg"
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";

const EmdrDecouvert = () => {
    return (
        <div className="flex flex-col pt-[90px] lg:pt-[125px]">
            <ScrollToTopOnMount />

            <PageHero image={imageDecouvert} alt="chemin qui se sépare en deux dans une forêt verdoyante">Comment l’EMDR a-t-il été découvert ?</PageHero>

            <div className="container mx-auto max-w-6xl px-4 flex flex-col lg:flex-row gap-6 items-center lg:items-start font-classic mt-4">
                <img className="max-h-[150px] lg:max-h-[200px] w-auto rounded-full lg:mt-12 shrink-0" src={francineShapiro}
                     alt="Francine Shapiro, emdr"/>
                <div className="w-full px-4 flex flex-col">
                    <h2 className="titre-section mt-12 mb-5">
                        Bref historique de la thérapie EMDR
                    </h2>
                    <p className="pb-3">
                        <a className="underline" href="https://www.emdr-france.org/lemdr-cest-quoi/la-therapie-emdr/"
                           rel="noopener noreferrer" target="_blank">
                            https://www.emdr-france.org/lemdr-cest-quoi/la-therapie-emdr/
                        </a>
                    </p>

                    <p className="pb-3">
                        L’EMDR a un nom et visage : celui d’une américaine nommée <a className="underline"
                                                                                     href="https://fr.wikipedia.org/wiki/Francine_Shapiro"
                                                                                     rel="noopener noreferrer"
                                                                                     target="_blank">
                        Francine Shapiro
                    </a>. C’est cette
                        psychologue qui, en 1987, a inventé « par hasard dans un parc » ce qui constituera plus tard la
                        thérapie EMDR. Elle fit l’expérience que des mouvements oculaires rapides permettaient à des
                        pensées et affects désagréables de devenir mieux supportables (notons qu’elle était à cette
                        époque en rémition de cancer).
                    </p>
                    <p className="pb-3">
                        Pugnace, elle se lança dans une thèse pour confirmer ses intuitions. Puis de la théorie à la
                        pratique elle expérimenta ses avancées sur des anciens soldats du Vietnam souffrant de
                        traumatismes de guerre (ce qui montre bien que l’on peut soigner des traumatismes des années
                        après).
                    </p>
                    <p className="pb-3">
                        Aujourd’hui, plus de <span className="font-semibold">2 millions de patients</span> à travers le
                        monde ont suivis un traitement en
                        EMDR. <br/>
                        La thérapie EMDR est la forme de thérapie qui a fait l’objet du plus grand nombre de recherches
                        scientifiques internationales ces dernières années.</p>
                    <p className="font-semibold pb-3">
                        Elle est reconnue dans le traitement du
                        trouble de stress post traumatique par l’OMS (2013), l’INSERM (2004 et 2015) et la Haute
                        Autorité de la Santé (2007).
                    </p>
                    <a className="underline w-full flex flex-col items-center my-10"
                       href="https://www.scienceshumaines.com/comment-j-ai-decouvert-l-emdr-entretien-avec-francine-shapiro_fr_33648.html"
                       rel="noopener noreferrer" target="_blank">
                        <img className="h-[400px] rounded-[10px] shadow-md" src={cerclePsy} alt="couverture Cercle Psy de décembre 2014"/>
                        <p className="pb-3 pt-5">
                            Sciences Humaines : Comment j'ai découvert l'EMDR, entretien avec Francine Shapiro
                        </p>
                    </a>

                </div>
            </div>

        </div>
    );
};

export default EmdrDecouvert;