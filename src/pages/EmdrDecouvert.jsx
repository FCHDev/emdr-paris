import React from 'react';
import img from "../images";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";
import {avecContenu, champ} from "../contenu/avecContenu";
import Texte from "../contenu/Texte";
import contenuPage from "../../content/decouvert.json";

const chargerContenu = () =>
    import("../../tina/__generated__/client").then(({default: client}) =>
        client.queries.decouvert({relativePath: "decouvert.json"}));

const Titre = ({contenu}) => <span data-tina-field={champ(contenu, "titre")}>{contenu.titre}</span>;

const EmdrDecouvert = ({contenu}) => (
    <div className="flex flex-col pt-[90px] lg:pt-[125px]">
        <ScrollToTopOnMount/>

        <PageHero image={img.foretverte} alt="chemin qui se sépare en deux dans une forêt verdoyante"><Titre contenu={contenu}/></PageHero>

        <div className="container mx-auto max-w-6xl px-4 flex flex-col lg:flex-row gap-6 items-center lg:items-start font-classic mt-4">
            <img className="max-h-[150px] lg:max-h-[200px] w-auto rounded-full lg:mt-12 shrink-0" {...img.francine} decoding="async"
                 alt="Francine Shapiro, emdr"/>
            <div className="w-full px-4 flex flex-col">
                <h2 className="titre-section mt-12 mb-5" data-tina-field={champ(contenu, "sousTitre")}>{contenu.sousTitre}</h2>
                <Texte contenu={contenu.texte} p="pb-3" gras="font-semibold" lien="underline" data-tina-field={champ(contenu, "texte")}/>
                <p className="font-semibold pb-3" data-tina-field={champ(contenu, "reconnaissance")}>{contenu.reconnaissance}</p>
                <a className="underline w-full flex flex-col items-center my-10" href={contenu.articleLien}
                   rel="noopener noreferrer" target="_blank" data-tina-field={champ(contenu, "articleLien")}>
                    <img className="h-[400px] w-auto rounded-[10px] shadow-md" {...img.cerclePsy} loading="lazy" decoding="async" alt="couverture Cercle Psy de décembre 2014"/>
                    <p className="pb-3 pt-5" data-tina-field={champ(contenu, "articleLegende")}>{contenu.articleLegende}</p>
                </a>
            </div>
        </div>
    </div>
);

export default avecContenu(EmdrDecouvert, "decouvert", contenuPage, chargerContenu);
