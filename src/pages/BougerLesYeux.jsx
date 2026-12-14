import React from 'react';
import img from "../images";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";
import {avecContenu, champ} from "../contenu/avecContenu";
import Texte from "../contenu/Texte";
import contenuPage from "../../content/bouger.json";

const chargerContenu = () =>
    import("../../tina/__generated__/client").then(({default: client}) =>
        client.queries.bouger({relativePath: "bouger.json"}));

const Titre = ({contenu}) => <span data-tina-field={champ(contenu, "titre")}>{contenu.titre}</span>;

const BougerLesYeux = ({contenu}) => (
    <div className="flex flex-col pt-[90px] lg:pt-[125px]">
        <ScrollToTopOnMount/>
        <PageHero image={img.emdr} alt="visage en gros plan avec deux doigts levés devant nous"><Titre contenu={contenu}/></PageHero>

        <div className="container mx-auto max-w-6xl flex font-classic mt-4">
            <div className="w-full px-4 flex flex-col">
                <h2 className="titre-section mt-12 mb-5" data-tina-field={champ(contenu, "sousTitre1")}>{contenu.sousTitre1}</h2>
                <p className="mb-6 lg:w-3/4 mx-auto bg-vert text-white text-center rounded-[10px] p-5 lg:text-lg">
                    <span className="italic font-semibold" data-tina-field={champ(contenu, "sigle")}>{contenu.sigle}</span>
                    <br/>
                    <span data-tina-field={champ(contenu, "sigleTraduction")}>{contenu.sigleTraduction}</span>
                </p>
                <Texte contenu={contenu.intro} p="pb-3" data-tina-field={champ(contenu, "intro")}/>
                <h2 className="titre-section mt-12 mb-5" data-tina-field={champ(contenu, "sousTitre2")}>{contenu.sousTitre2}</h2>
                <Texte contenu={contenu.recit} p="pb-3" gras="text-vert font-bold" data-tina-field={champ(contenu, "recit")}/>
                <figure className="sm:w-1/2 mx-auto my-8">
                    <blockquote>
                        <p className=" bg-vert text-white" data-tina-field={champ(contenu, "citation")}>{contenu.citation}</p>
                    </blockquote>
                    <figcaption className="pt-1 text-sm">
                        <span className="font-semibold" data-tina-field={champ(contenu, "citationAuteur")}>{contenu.citationAuteur} </span>
                        <cite data-tina-field={champ(contenu, "citationSource")}>{contenu.citationSource}</cite>
                    </figcaption>
                </figure>
                <Texte contenu={contenu.conclusion} p="pb-3" data-tina-field={champ(contenu, "conclusion")}/>
            </div>
        </div>
    </div>
);

export default avecContenu(BougerLesYeux, "bouger", contenuPage, chargerContenu);
