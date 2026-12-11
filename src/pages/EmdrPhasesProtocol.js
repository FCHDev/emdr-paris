import React from 'react';
import imageDecouvert from "../assets/images/forest.jpg"
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";

const EmdrPhasesProtocol = () => {
    return (
        <div className="flex flex-col pt-[90px] lg:pt-[125px]">
            <ScrollToTopOnMount />
            <PageHero image={imageDecouvert} alt="route traversant une forêt baignée de lumière">Les 8 phases du protocole</PageHero>

            <div className="container mx-auto max-w-6xl flex font-classic mt-4">
                <div className="w-full px-4 flex flex-col">

                    <p className="pb-3">
                        Quand on pense EMDR on pense psycho-trauma. D’ailleurs l’OMS préconise en priorité l’EMDR pour
                        le traitement des états de stress post-traumatisme. On pense aussi aux troubles anxieux ainsi
                        qu’à ceux de l’attachement. <br/>
                        Mais les indications de l’EMDR sont beaucoup plus larges dans la mesure où ce traitement
                        original est une psychothérapie à part entière. <br/><br/>
                        Ce qui m’amène à préciser les 8 phases de la thérapie EMDR (issues du protocole standard).
                    </p>

                    <div className="relative block bg-bleu mb-6 rounded-[10px] overflow-hidden border-b-[6px] border-b-vertflash">
                        <img
                            alt=""
                            src="https://images.unsplash.com/photo-1495653797063-114787b77b23?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1400&q=70"
                            className="absolute inset-0 h-full w-full object-cover opacity-25"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => { e.currentTarget.style.display = "none"; }}
                        />
                        <div className="relative p-6 lg:p-9">
                            <p className="text-sm font-semibold uppercase tracking-widest mb-3">
                                <span className="bg-orange text-white py-1 px-3 rounded-full">Phase 1</span>
                            </p>

                            <p className="font-title text-2xl lg:text-3xl font-bold text-white">Anamnèse du patient</p>

                            <div>
                                <div
                                    className="mt-4">
                                    <p className="text-white text-base">
                                        Cette première phase est commune à toutes les formes de thérapie. On fait
                                        connaissance, on sonde la possibilité d’un transfert positif c’est-à-dire s’il
                                        peut y avoir une confiance réciproque entre le thérapeute et son patient.
                                        C’est essentiel pour toutes les formes de thérapeutique mais particulièrement en
                                        EMDR où il s’agira d’aborder les psycho-traumas.
                                        Puis le thérapeute EMDR expliquera brièvement en quoi consiste l’EMDR. Il
                                        s’assurera que c’est une bonne indication pour la personne qui se présente au
                                        cabinet.
                                        Un aspect de cette évaluation concerne la capacité de la personne à faire face
                                        aux souvenirs de l'événement traumatisant qui seront ravivés pendant la
                                        thérapie. Le thérapeute préparera alors avec le patient un plan de traitement
                                        avec les différents plans de ciblages.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative block bg-bleu mb-6 rounded-[10px] overflow-hidden border-b-[6px] border-b-vertflash">
                        <img
                            alt=""
                            src="https://images.unsplash.com/photo-1489659639091-8b687bc4386e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1400&q=70"
                            className="absolute inset-0 h-full w-full object-cover opacity-25"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => { e.currentTarget.style.display = "none"; }}
                        />
                        <div className="relative p-6 lg:p-9">
                            <p className="text-sm font-semibold uppercase tracking-widest mb-3">
                                <span className="bg-orange text-white py-1 px-3 rounded-full">Phase 2</span>
                            </p>

                            <p className="font-title text-2xl lg:text-3xl font-bold text-white">Préparation et relaxation</p>

                            <div>
                                <div
                                    className="mt-4">
                                    <p className="text-white">
                                        Le thérapeute EMDR apprendra à son patient quelques techniques d’auto-régulation émotionnelles
                                        (stabiliser un « lieu sûr » et établir un « contenant »). Ces deux exercices sont
                                        complémentaires. Avec le lieu sûr on s’assurera que le patient puisse « redescendre en pression
                                        » après l’évocation de ses traumatismes. L’idée ici est de garder le patient dans une « fenêtre
                                        de tolérance » acceptable en l’ancrant dans le présent à un endroit sécurisant pour lui. Il est
                                        en effet très important de s’assurer que le patient soit capable de contrôler ses émotions
                                        succédant à une expérience désagréable. <br/>
                                        Avec l’exercice du contenant nous cherchons à cibler la capacité du patient à pouvoir « ne pas
                                        penser tout le temps » aux choses désagréables. Mettre un stop aux pensés du cerveau en quelque
                                        sorte. Nous créons alors ce que j’appelle « une salle d’attente » pour les sensations et
                                        émotions négatives.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative block bg-bleu mb-6 rounded-[10px] overflow-hidden border-b-[6px] border-b-vertflash">
                        <img
                            alt=""
                            src="https://images.unsplash.com/photo-1596008194705-2091cd6764d4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1400&q=70"
                            className="absolute inset-0 h-full w-full object-cover opacity-25"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => { e.currentTarget.style.display = "none"; }}
                        />
                        <div className="relative p-6 lg:p-9">
                            <p className="text-sm font-semibold uppercase tracking-widest mb-3">
                                <span className="bg-orange text-white py-1 px-3 rounded-full">Phase 3</span>
                            </p>

                            <p className="font-title text-2xl lg:text-3xl font-bold text-white">Évaluation de la cible</p>

                            <div>
                                <div
                                    className="mt-4">
                                    <div className="text-white">
                                        <p className="pb-3">
                                            Nous entrons avec la phase trois dans le « cœur du réacteur » EMDR (procédure EMDR standard en
                                            onze points de la phase 3 à la phase 8). <br/>
                                            La <span className="underline font-semibold">cible</span> est le souvenir que l’on va retraiter
                                            en EMDR. Stockée au niveau du corps, cette
                                            expérience incarne un réseau de mémoire. Elle est le point de départ à partir desquelles
                                            les <span className="underline font-semibold">canaux associatifs</span> émergent spontanément.
                                        </p>
                                        <p className="pb-3">
                                            Pour chaque situation anxiogène dans le présent, en lien avec un événement traumatisant, le
                                            patient est invité à lier ensemble :
                                        </p>
                                        <ul className="w-3/4 mx-auto">
                                            <li>✓ une <span className="underline font-semibold">image</span> qui représente le mieux
                                                l'événement ou la situation
                                            </li>
                                            <li>✓ une idée négative associée à l'événement qui résonne comme « encore vraie » maintenant
                                                dans le présent (« <span className="underline font-semibold">cognition négative</span> »)
                                            </li>
                                            <li>✓ et une « <span className="underline font-semibold">cognition positive</span> » (ce que le
                                                patient préfèrerai penser de lui-même au
                                                présent)
                                            </li>
                                        </ul>
                                        <p className="py-3">
                                            Puis le patient évalue au niveau « de ses tripes » la validité de l'idée positive sur une
                                            échelle numérique. C’est la <span className="underline font-semibold">VOC</span> – Validity Of
                                            Cognition sur une échelle de 1 à 7. Il se sera
                                            ensuite inviter à décrire les <span
                                            className="underline font-semibold">émotions</span> ressenties au présent lorsqu’il se centre
                                            sur l’image et
                                            la <span className="underline font-semibold">congnition négative</span>.
                                        </p>
                                        <p className="pb-3">
                                            <span className="underline font-semibold">La procédure standard en onze points</span> se
                                            poursuit. Le patient est maintenant convié à associer
                                            l'image anxiogène et l'idée négative. Il évalue l'ampleur de sa détresse sur une échelle
                                            numérique (de 0 - tout va bien à 10 - détresse intense). C’est l’échelle du <span
                                            className="underline font-semibold">SUD</span> – Subjectif Unit
                                            of Distress.
                                        </p>
                                        <p className="pb-3">
                                            Enfin on va dans le corps : la détresse émotionnelle se traduit par un malaise physique qu'il
                                            est invité à localiser sur son corps. C’est le <span className="underline font-semibold">siège de la sensation corporelle</span>.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative block bg-bleu mb-6 rounded-[10px] overflow-hidden border-b-[6px] border-b-vertflash">
                        <img
                            alt=""
                            src="https://images.unsplash.com/photo-1467015806515-b6effeb01f5f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1400&q=70"
                            className="absolute inset-0 h-full w-full object-cover opacity-25"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => { e.currentTarget.style.display = "none"; }}
                        />
                        <div className="relative p-6 lg:p-9">
                            <p className="text-sm font-semibold uppercase tracking-widest mb-3">
                                <span className="bg-orange text-white py-1 px-3 rounded-full">Phase 4</span>
                            </p>

                            <p className="font-title text-2xl lg:text-3xl font-bold text-white">Désensibilisation</p>

                            <div>
                                <div
                                    className="mt-4">
                                    <p className="pb-3 text-white">
                                        Le patient se fixe sur l'image traumatisante, l'idée négative et le ressenti corporel. Le
                                        thérapeute lui demande de suivre en même temps avec les yeux ses doigts (ou d’autres
                                        stimulations bilatérales alternées). <br/>
                                        Le patient est encouragé à suivre « en laissant se faire »
                                        les associations mentales qui se font naturellement pendant cet exercice. Sans perdre de vue
                                        l’évènement cible, cette phase du traitement continue jusqu'à ce que le patient n’éprouve plus
                                        de perturbations. En cas de blocage, le thérapeute a dans sa boîte à outils des éléments afin de
                                        réaliser des « tissages cognitifs » pertinents.
                                    </p>
                                    <p className="text-white">
                                        Mais gardez présent à l’esprit que le thérapeute
                                        n’interprétera pas vos associations mais « laissera se faire ». Cette phase se poursuit tant que
                                        le patient continue à ressentir des perturbations sur l’échelle du SUD quand on le reconfronte
                                        avec la cible.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative block bg-bleu mb-6 rounded-[10px] overflow-hidden border-b-[6px] border-b-vertflash">
                        <img
                            alt=""
                            src="https://images.unsplash.com/photo-1549187774-b4e9b0445b41?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1400&q=70"
                            className="absolute inset-0 h-full w-full object-cover opacity-25"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => { e.currentTarget.style.display = "none"; }}
                        />
                        <div className="relative p-6 lg:p-9">
                            <p className="text-sm font-semibold uppercase tracking-widest mb-3">
                                <span className="bg-orange text-white py-1 px-3 rounded-full">Phase 5</span>
                            </p>

                            <p className="font-title text-2xl lg:text-3xl font-bold text-white">Installation</p>

                            <div>
                                <div
                                    className="mt-4">
                                    <p className="text-white">
                                        Cette phase 5 vise à associer l'idée positive souhaitée par le patient à ce qu'il reste du
                                        souvenir de l'événement traumatisant. Cette étape se poursuit tant que la cognition positive
                                        n’est pas parfaitement installée.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative block bg-bleu mb-6 rounded-[10px] overflow-hidden border-b-[6px] border-b-vertflash">
                        <img
                            alt=""
                            src="https://images.unsplash.com/uploads/1412533519888a485b488/bb9f9777?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1400&q=70"
                            className="absolute inset-0 h-full w-full object-cover opacity-25"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => { e.currentTarget.style.display = "none"; }}
                        />
                        <div className="relative p-6 lg:p-9">
                            <p className="text-sm font-semibold uppercase tracking-widest mb-3">
                                <span className="bg-orange text-white py-1 px-3 rounded-full">Phase 6</span>
                            </p>

                            <p className="font-title text-2xl lg:text-3xl font-bold text-white">Bilan corporel (body-scan)</p>

                            <div>
                                <div
                                    className="mt-4">
                                    <p className="text-white">
                                        Le patient garde à l'esprit l'événement traumatisant et l'idée positive à laquelle il a été
                                        associé durant la phase 5 et passe en revue ses sensations corporelles. Le but de cette phase
                                        est de repérer des « tensions » ou des « sensations négatives » qui subsisteraient et d'aider à
                                        les dissiper.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative block bg-bleu mb-6 rounded-[10px] overflow-hidden border-b-[6px] border-b-vertflash">
                        <img
                            alt=""
                            src="https://images.unsplash.com/photo-1590007530236-b51ff30f5d3b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1400&q=70"
                            className="absolute inset-0 h-full w-full object-cover opacity-25"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => { e.currentTarget.style.display = "none"; }}
                        />
                        <div className="relative p-6 lg:p-9">
                            <p className="text-sm font-semibold uppercase tracking-widest mb-3">
                                <span className="bg-orange text-white py-1 px-3 rounded-full">Phase 7</span>
                            </p>

                            <p className="font-title text-2xl lg:text-3xl font-bold text-white">Clôture</p>

                            <div>
                                <div
                                    className="mt-4">
                                    <p className="text-white">
                                        À la fin d'une séance, il est de la responsabilité du thérapeute de prendre le temps afin de
                                        s’assurer que son patient se trouve dans un état émotionnel stable, et ce qu’il s’agisse d’une
                                        séance complète ou incomplète. Il n’oublie pas de mentionner que le travail continue entre les
                                        séances et déclare se tenir disponible pour son patient entre les deux séances. <br/>
                                        Il propose au
                                        patient de tenir un « journal de bord » et rappelle à son patient qu’il possède désormais un «
                                        lieu sûr » et un « contenant » opérationnels.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative block bg-bleu mb-6 rounded-[10px] overflow-hidden border-b-[6px] border-b-vertflash">
                        <img
                            alt=""
                            src="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1400&q=70"
                            className="absolute inset-0 h-full w-full object-cover opacity-25"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => { e.currentTarget.style.display = "none"; }}
                        />
                        <div className="relative p-6 lg:p-9">
                            <p className="text-sm font-semibold uppercase tracking-widest mb-3">
                                <span className="bg-orange text-white py-1 px-3 rounded-full">Phase 8</span>
                            </p>

                            <p className="font-title text-2xl lg:text-3xl font-bold text-white">Réévaluation</p>

                            <div>
                                <div
                                    className="mt-4">
                                    <p className="text-white">
                                        Au début de la séance suivante le thérapeute vérifie chez son patient la stabilité des effets
                                        thérapeutiques (plus de perturbations en lien avec l’évènement-cible). Il ajuste le plan de
                                        traitement le cas échéant.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default EmdrPhasesProtocol;