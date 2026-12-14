import React from 'react';
import img from "../images";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";
import {avecContenu, champ} from "../contenu/avecContenu";
import Texte from "../contenu/Texte";
import contenuPage from "../../content/dico.json";

const chargerContenu = () =>
    import("../../tina/__generated__/client").then(({default: client}) =>
        client.queries.dico({relativePath: "dico.json"}));

const Titre = ({contenu}) => <span data-tina-field={champ(contenu, "titre")}>{contenu.titre}</span>;

const Dico = ({contenu}) => (
    <div className="flex flex-col pt-[90px] lg:pt-[125px]">
        <ScrollToTopOnMount/>
        <PageHero image={img.laccheserys} alt="randonneur au bord d’un lac de montagne face aux sommets enneigés"><Titre contenu={contenu}/></PageHero>

        <div className="container mx-auto max-w-6xl flex font-classic mt-4">
            <div className="w-full px-4 flex flex-col">
                {contenu.entrees.map((e, i) => (
                    <div key={i}>
                        <h2 className="titre-section mt-12 mb-5" data-tina-field={champ(e, "titre")}>{e.titre}</h2>
                        <Texte contenu={e.texte} p="pb-3" data-tina-field={champ(e, "texte")}/>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default avecContenu(Dico, "dico", contenuPage, chargerContenu);
