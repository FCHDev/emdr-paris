import React from 'react';
import img from "../images";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";
import {avecContenu, champ} from "../contenu/avecContenu";
import Texte from "../contenu/Texte";
import contenuPage from "../../content/trauma.json";

const chargerContenu = () =>
    import("../../tina/__generated__/client").then(({default: client}) =>
        client.queries.trauma({relativePath: "trauma.json"}));

const Titre = ({contenu}) => <span data-tina-field={champ(contenu, "titre")}>{contenu.titre}</span>;

const EmdrTrauma = ({contenu}) => (
    <div className="flex flex-col pt-[90px] lg:pt-[125px]">
        <ScrollToTopOnMount/>

        <PageHero image={img.fillemalheureusesursofa} alt="femme qui se prend la tête entre les mains assise sur un canapé"><Titre contenu={contenu}/></PageHero>

        <div className="container mx-auto max-w-6xl flex font-classic mt-4">
            <div className="w-full px-4 flex flex-col">
                <h2 className="titre-section mt-12 mb-5" data-tina-field={champ(contenu, "sousTitre1")}>{contenu.sousTitre1}</h2>
                <Texte contenu={contenu.texte1} p="pb-3" data-tina-field={champ(contenu, "texte1")}/>
                <h2 className="titre-section mt-12 mb-5" data-tina-field={champ(contenu, "sousTitre2")}>{contenu.sousTitre2}</h2>
                <Texte contenu={contenu.texte2} p="pb-3" data-tina-field={champ(contenu, "texte2")}/>
                <Texte contenu={contenu.encadre} p="" className="encadre my-4" data-tina-field={champ(contenu, "encadre")}/>
                <p className="pt-5 pb-3" data-tina-field={champ(contenu, "cartesIntro")}>{contenu.cartesIntro}</p>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 my-4 text-center">
                    {contenu.cartes.map((c, i) => (
                        <div key={i} className="carte !p-5 flex flex-col justify-center">
                            <p className="font-semibold text-bleu" data-tina-field={champ(c, "titre")}>{c.titre}</p>
                            <p className="italic text-gray-600" data-tina-field={champ(c, "texte")}>{c.texte}</p>
                        </div>
                    ))}
                </div>
                <Texte contenu={contenu.texte3} p="pb-3" data-tina-field={champ(contenu, "texte3")}/>
                <Texte contenu={contenu.conclusion} p="" gras="font-semibold"
                       className="my-4 bg-vert text-white text-center rounded-[10px] p-5 font-title text-lg lg:text-xl"
                       data-tina-field={champ(contenu, "conclusion")}/>
            </div>
        </div>
    </div>
);

export default avecContenu(EmdrTrauma, "trauma", contenuPage, chargerContenu);
