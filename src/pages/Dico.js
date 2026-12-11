import React from 'react';
import imageDico from "../assets/images/laccheserys.jpeg";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";

const Dico = () => {

    const DicoItems = [
        {
            "title": "Cognition négative",
            "content": [
                "Une cognition est une pensée que nous avons sur nous-même et qui organise notre perception du monde. Les cognitions ont donc des effets réels sur nos actions, nos comportements et nos pensées. Pour le dire autrement une cognition négative c’est du passé encore vrai aujourd’hui.",
                "Tous traumas entraînent une cognition négative. Par exemple un enfant abandonné sera comme pour ainsi dire programmé à se dire qu’il n’est pas digne d’amour.",
                "Cette cognition négative a cinq critères : ",
                "1. Elle est autoréférencée (elle définit en tant que personne. Elle est formulée en « je ».",
                "2. Elle touche à l'affect.",
                "3. Elle est active toute la vie.",
                "4. Elle est irrationnelle.",
                "5. Elle se généralise au reste des comportements.",
                "Qui je deviens si je ne suis plus victime ? Je ne me connais plus.",
                "Avec l’instauration de la VOC (Validity of cognition) L’EMDR insiste sur un éléments clinique fondamental. Il ne suffit pas de savoir ce que l’on voudrait être encore faut il y croire ! La VOC c’est le ressenti « dans les tripes » : sur une échelle de 1 (« tout à fait faux ») à 7 (« Tout à fait vrai ») le patient chiffre à combien il ressent comme vrai maintenant sa cognition positive (en lien avec l’évènement-cible).",
            ]
        },
        {
            "title": "Trauma simple vs Trauma complexe",
            "content": [
                "Le « miracle » de l’EMDR se produit la plupart du temps sur les traumas simples."
            ]
        },
    ]

    return (
        <div className="flex flex-col pt-[90px] lg:pt-[125px]">
            <ScrollToTopOnMount />
            <PageHero image={imageDico} alt="randonneur au bord d’un lac de montagne face aux sommets enneigés">Dico EMDR</PageHero>

            <div className="container mx-auto max-w-6xl flex font-classic mt-4">
                <div className="w-full px-4 flex flex-col">
                    {DicoItems.map((item, index) => (
                        <div key={index}>
                            <h2 className="titre-section mt-12 mb-5">
                                {item.title}
                            </h2>
                            {item.content.map((content, index) => (
                                <p className="pb-3" key={index}>
                                    {content}
                                </p>
                            ))}
                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
};

export default Dico;