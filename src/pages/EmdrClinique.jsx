import React from 'react';
import img from "../images";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";
import {avecContenu, champ} from "../contenu/avecContenu";
import Texte from "../contenu/Texte";
import contenuPage from "../../content/clinique.json";

const chargerContenu = () =>
    import("../../tina/__generated__/client").then(({default: client}) =>
        client.queries.clinique({relativePath: "clinique.json"}));

const Titre = ({contenu}) => <span data-tina-field={champ(contenu, "titre")}>{contenu.titre}</span>;

const EmdrClinique = ({contenu}) => (
    <div className="flex flex-col pt-[90px] lg:pt-[125px]">
        <ScrollToTopOnMount/>
        <PageHero image={img.ruralfindete} alt="chemin de campagne bordé d’arbres en fin d’été"><Titre contenu={contenu}/></PageHero>

        <div className="container mx-auto max-w-6xl flex font-classic mt-4">
            <div className="w-full px-4 flex flex-col">
                {contenu.sections.map((s, i) => (
                    <div key={i}>
                        <h2 className="titre-section mt-12 mb-5" data-tina-field={champ(s, "titre")}>{s.titre}</h2>
                        <Texte contenu={s.texte} p="pb-3" gras="font-semibold" data-tina-field={champ(s, "texte")}/>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default avecContenu(EmdrClinique, "clinique", contenuPage, chargerContenu);
