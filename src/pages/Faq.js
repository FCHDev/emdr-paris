import React from 'react';
import imageClinique from "../assets/images/questions.jpg";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";

const Faq = () => {

    const FaqItems = [
        {
            "title": "Combien de temps dure une thérapie EMDR ?",
            "content": ["De quelques séances pour les traumas simples (plus on est près de l’évènement traumatique plus ça peut partir vite d’où l’importance de consulter le plus rapidement possible). A des années pour des traumas complexes (ne repose pas sur un élément particulier). Ce n’est pas une thérapie magique. Ex : trouble de l’attachement le patient n’a pas un souvenir précis des évènements anciens. Travail sur la restauration de l’enfant intérieur. Mais on obtient en plusieurs années ce que l’on n’obtiendra pas dans une thérapie plus classique uniquement basé sur la parole."]
        },
        {
            "title": "Peut-on pratiquer l'EMDR tout seul ?",
            "content": ["Taper EMDR sur « YouTube » et il vous sera alors proposé plusieurs vidéos pour faire de l’EMDR tout seul. Cela n’est pas sérieux. S’il est possible de vous auto-apaiser avec des stimulations bilatérales alternées (technique que vous enseignera votre praticien EMDR), l’EMDR est une psychothérapie donc, autant que l’outil, c’est le lien de confiance à l’autre qui soigne. De toute façon le cerveau n’est pas bête et comporte ce que je nomme un « fusible de coupe-circuit ». Si les perturbations sont trop fortes votre cerveau choisira le beau moment pour que cela sorte. Et il y a fort à parier que, plus que seul chez vous devant Youtube, il choisisse le lien pour ça : le cabinet du thérapeute EMDR."]
        },
        {
            "title": "Qui peut pratiquer/Qui a le droit de pratiquer l’EMDR ?",
            "content": ["Professionnel diplômé. Plus que l’outil c’est la personne qui mène la thérapie qui compte. Une personne en qui on peut avoir confiance. Car la confiance est l’inverse de la peur. Inscription sur les annuaires EMDR France (des médecins, des psychologues DE ou des psychothérapeute ARS = pas des « coach de vie /RH ) qui laisse tomber le patient quand ça les dépassent.", "Un thérapeute disponible : quand on active le cerveau il va continuer à travailler en dehors des séances. Ainsi il n’est pas rare que tel patient sorte du cabinet avec un scanner corporel OK et qui, deux jours après, nous téléphone en disant que tel ou tel chose est ressortie il ne sait pas comment ni pourquoi ? Il faut alors être disponible pour lui.", "Accepter un patient en thérapie est un véritable engagement, à la fois pour le patient mais aussi pour le thérapeute. Les traumatismes c’est comme les panneaux dans les gares : attention un train peut en cacher un autre. En cela un patient ne vient jamais pour les vraies raisons. Parce que c’est inconscient. Les effets se font sentir mais le patient n’a pas la vision globale des choses."]
        },
    ]

    return (
        <div className="flex flex-col pt-[90px] lg:pt-[125px]">
            <ScrollToTopOnMount />

            <PageHero image={imageClinique} alt="statuette du Penseur de Rodin">Questions fréquentes</PageHero>

            <div className="container mx-auto max-w-6xl flex font-classic mt-4">
                <div className="w-full px-4 flex flex-col">
                    {FaqItems.map((item, index) => (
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
                    <h2 className="titre-section mt-12 mb-5">
                        Est-ce que Etienne Duménil ne pratique que la psychothérapie EMDR ?
                    </h2>
                    <p className="pb-3">
                        La réponse est non. Je suis psychologue clinicien psychanalyste. Philosophe de première formation. L’EMDR est une corde importante à mon arc thérapeutique mais certainement pas la seule. C’est comme lorsque que l’on rénove une maison : c’est mieux de ne pas avoir un seul outil dans sa boîte. <br/>
                        Pour en savoir plus sur mon parcours et mon cadre de travail je vous invite à consulter mon site internet principal
                        <a className="font-semibold pl-1 text-vert underline" href="https://www.psy95.paris" rel="noopener noreferrer" target="_blank">
                        www.psy95.paris
                        </a>
                    </p>
                    <h2 className="titre-section mt-12 mb-5">
                        Cadre de travail et tarifs
                    </h2>
                    <p className="pb-3">
                        Tous les psychologues ne pratiquent pas l’EMDR. Sur le model des médecins spécialistes les tarifs sont adaptés en conséquences (formation continue et travail de supervision).<br/><br/>
                        <span className="font-bold text-bleu">90 euros</span> la séance de 45 minutes,<br/>
                        <span className="font-bold text-bleu">140 euros</span> la séance de 1h30 (séance de désensibilisation).<br/><br/>
                        À noter que les séances d’EMDR ne sont pas remboursées par la sécurité sociale. Néanmoins les mutuelles peuvent prendre en charge une partie des frais engagés. Renseignez-vous auprès de votre mutuelle.<br/><br/>
                        Une note d’honoraire vous sera remise sur demande.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Faq;