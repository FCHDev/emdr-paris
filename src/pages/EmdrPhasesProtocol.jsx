import React from 'react';
import img from "../images";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";
import {avecContenu, champ} from "../contenu/avecContenu";
import Texte from "../contenu/Texte";
import contenuPage from "../../content/phases.json";

const chargerContenu = () =>
    import("../../tina/__generated__/client").then(({default: client}) =>
        client.queries.phases({relativePath: "phases.json"}));

const Titre = ({contenu}) => <span data-tina-field={champ(contenu, "titre")}>{contenu.titre}</span>;

// Photo de fond de chaque phase (le texte vient de content/phases.json).
const fonds = [img.phase1, img.phase2, img.phase3, img.phase4, img.phase5, img.phase6, img.phase7, img.phase8];

const EmdrPhasesProtocol = ({contenu}) => (
    <div className="flex flex-col pt-[90px] lg:pt-[125px]">
        <ScrollToTopOnMount/>
        <PageHero image={img.forest} alt="route traversant une forêt baignée de lumière"><Titre contenu={contenu}/></PageHero>

        <div className="container mx-auto max-w-6xl flex font-classic mt-4">
            <div className="w-full px-4 flex flex-col">
                <Texte contenu={contenu.intro} p="pb-3" data-tina-field={champ(contenu, "intro")}/>

                {contenu.phases.map((phase, i) => (
                    <div key={i} className="relative block bg-bleu mb-6 rounded-[10px] overflow-hidden border-b-[6px] border-b-vertflash">
                        {fonds[i] && (
                            <img
                                alt=""
                                {...fonds[i]}
                                sizes="(min-width: 1152px) 1100px, 100vw"
                                className="absolute inset-0 h-full w-full object-cover opacity-25"
                                loading="lazy"
                                decoding="async"
                                onError={(e) => { e.currentTarget.style.display = "none"; }}
                            />
                        )}
                        <div className="relative p-6 lg:p-9">
                            <p className="text-sm font-semibold uppercase tracking-widest mb-3">
                                <span className="bg-orange text-white py-1 px-3 rounded-full">Phase {i + 1}</span>
                            </p>
                            <p className="font-title text-2xl lg:text-3xl font-bold text-white" data-tina-field={champ(phase, "titre")}>{phase.titre}</p>
                            <Texte contenu={phase.texte} className="mt-4 text-white" p="pb-3 last:pb-0" liste="w-3/4 mx-auto pb-3"
                                   gras="underline font-semibold" data-tina-field={champ(phase, "texte")}/>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default avecContenu(EmdrPhasesProtocol, "phases", contenuPage, chargerContenu);
