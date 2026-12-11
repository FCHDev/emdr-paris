import React from 'react';
import img from "../images";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";
import contenuFaq from "../../content/faq.json";
import { avecContenu, champ } from "../contenu/avecContenu";
import Texte from "../contenu/Texte";

const chargerFaq = () =>
    import("../../tina/__generated__/client").then(({ default: client }) =>
        client.queries.faq({ relativePath: "faq.json" }));

const Faq = ({contenu}) => (
    <div className="flex flex-col pt-[90px] lg:pt-[125px]">
        <ScrollToTopOnMount/>

        <PageHero image={img.questions} alt="statuette du Penseur de Rodin">
            <span data-tina-field={champ(contenu, "titre")}>{contenu.titre}</span>
        </PageHero>

        <div className="container mx-auto max-w-6xl flex font-classic mt-4">
            <div className="w-full px-4 flex flex-col">
                {contenu.questions.map((q, i) => (
                    <div key={i}>
                        <h2 className="titre-section mt-12 mb-5" data-tina-field={champ(q, "question")}>{q.question}</h2>
                        <Texte contenu={q.reponse} p="pb-3" gras="font-bold text-bleu"
                               data-tina-field={champ(q, "reponse")}/>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default avecContenu(Faq, "faq", contenuFaq, chargerFaq);
