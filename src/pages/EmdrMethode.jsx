import React from 'react';
import img from "../images";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";
import {avecContenu, champ} from "../contenu/avecContenu";
import Texte from "../contenu/Texte";
import contenuPage from "../../content/methode.json";

const chargerContenu = () =>
    import("../../tina/__generated__/client").then(({default: client}) =>
        client.queries.methode({relativePath: "methode.json"}));

const Titre = ({contenu}) => <span data-tina-field={champ(contenu, "titre")}>{contenu.titre}</span>;

const EmdrMethode = ({contenu}) => (
    <div className="flex flex-col pt-[90px] lg:pt-[125px]">
        <ScrollToTopOnMount/>

        <PageHero image={img.manSunset} alt="homme debout sur une crête au coucher du soleil"><Titre contenu={contenu}/></PageHero>

        <div className="container mx-auto max-w-6xl flex font-classic mt-4">
            <div className="w-full px-4 flex flex-col">
                <h2 className="titre-section mt-12 mb-5" data-tina-field={champ(contenu, "sousTitre")}>{contenu.sousTitre}</h2>
                <Texte contenu={contenu.intro} p="pb-3" gras="font-semibold" data-tina-field={champ(contenu, "intro")}/>
                <Texte contenu={contenu.encodage} liste="pb-3 w-3/4 mx-auto" data-tina-field={champ(contenu, "encodage")}/>
                <Texte contenu={contenu.apresListe} p="pb-3" data-tina-field={champ(contenu, "apresListe")}/>
                <div className="flex flex-col lg:flex-row">
                    <img className="lg:h-[250px] w-full lg:w-auto object-cover rounded-t-[10px] lg:rounded-l-[10px] lg:rounded-tr-none" {...img.plombier} sizes="(min-width: 1024px) 375px, 100vw" loading="lazy" decoding="async" alt="un plombier qui dépanne une machine à laver"/>
                    <div className="encadre lg:rounded-l-none">
                        <span className="font-semibold block" data-tina-field={champ(contenu, "casTitre")}>{contenu.casTitre}</span>
                        <Texte contenu={contenu.casTexte} p="" data-tina-field={champ(contenu, "casTexte")}/>
                    </div>
                </div>
                <Texte contenu={contenu.texte} p="py-3" gras="font-normal underline" data-tina-field={champ(contenu, "texte")}/>
                <div className="encadre my-4">
                    <span className="font-semibold block" data-tina-field={champ(contenu, "exempleTitre")}>{contenu.exempleTitre}</span>
                    <Texte contenu={contenu.exempleTexte} p="" gras="font-normal underline" data-tina-field={champ(contenu, "exempleTexte")}/>
                </div>
                <Texte contenu={contenu.conclusion} p="py-3" data-tina-field={champ(contenu, "conclusion")}/>
            </div>
        </div>
    </div>
);

export default avecContenu(EmdrMethode, "methode", contenuPage, chargerContenu);
