import React from 'react';
import img from "../images";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";
import {avecContenu, champ} from "../contenu/avecContenu";
import Texte from "../contenu/Texte";
import contenuPage from "../../content/efficace.json";
import accessSVG from "../assets/svg/access.svg";
import stimulateSVG from "../assets/svg/energy-drink.svg";
import linkSVG from "../assets/svg/link.svg";

const chargerContenu = () =>
    import("../../tina/__generated__/client").then(({default: client}) =>
        client.queries.efficace({relativePath: "efficace.json"}));

const Titre = ({contenu}) => <span data-tina-field={champ(contenu, "titre")}>{contenu.titre}</span>;

// Icône et couleur de chaque carte « action » (le texte vient de content/efficace.json).
const styleActions = [
    {icone: accessSVG, fond: "bg-orange"},
    {icone: stimulateSVG, fond: "bg-vert"},
    {icone: linkSVG, fond: "bg-vertflash"},
];

const EmdrEfficace = ({contenu}) => (
    <div className="flex flex-col pt-[90px] lg:pt-[125px]">
        <ScrollToTopOnMount/>

        <PageHero image={img.borddefalaise} alt="paysage de montagne"><Titre contenu={contenu}/></PageHero>

        <div className="container mx-auto max-w-6xl flex font-classic mt-4">
            <div className="w-full px-4 flex flex-col">
                <h2 className="titre-section mt-12 mb-5" data-tina-field={champ(contenu, "sousTitre")}>{contenu.sousTitre}</h2>
                <Texte contenu={contenu.intro} p="pb-3" gras="font-semibold underline" data-tina-field={champ(contenu, "intro")}/>

                <div className="grid gap-6 md:grid-cols-3 my-8">
                    {contenu.actions.map((c, i) => (
                        <div key={i} className="carte text-center">
                            <div className={`mx-auto mb-4 flex items-center justify-center h-20 w-20 rounded-full ${styleActions[i % 3].fond}`}>
                                <img src={styleActions[i % 3].icone} alt="" aria-hidden="true" className="h-11 w-11"/>
                            </div>
                            <h3 className="carte-titre mb-2" data-tina-field={champ(c, "titre")}>{c.titre}</h3>
                            <Texte contenu={c.texte} p="" data-tina-field={champ(c, "texte")}/>
                        </div>
                    ))}
                </div>

                <Texte contenu={contenu.tempsIntro} p="pb-3" gras="font-semibold underline" data-tina-field={champ(contenu, "tempsIntro")}/>
                {contenu.temps.map((t, i) => (
                    <div key={i} className="pb-3 flex items-center">
                        <div className="bg-vert text-white font-semibold rounded-full flex justify-center items-center min-w-[30px] h-[30px] mr-2">
                            {i + 1}
                        </div>
                        <Texte contenu={t.texte} p="" gras="font-semibold" data-tina-field={champ(t, "texte")}/>
                    </div>
                ))}
                <Texte contenu={contenu.conclusion} p="pb-3" data-tina-field={champ(contenu, "conclusion")}/>
            </div>
        </div>
    </div>
);

export default avecContenu(EmdrEfficace, "efficace", contenuPage, chargerContenu);
