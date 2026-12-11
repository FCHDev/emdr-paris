import React from 'react';
import img from "../images";
import contenuAccueil from "../../content/accueil.json";
import { avecContenu } from "../avecContenu";

const chargerAccueil = () =>
    import("../../tina/__generated__/client").then(({ default: client }) =>
        client.queries.accueil({ relativePath: "accueil.json" }));
import {NavLink} from "react-router-dom";
import SVGProtocol from "../assets/svg/checklist.svg";
import SVGTherapy from "../assets/svg/therapy.svg";
import SVGStudies from "../assets/svg/open-book.svg";
import SVGProximity from "../assets/svg/proximity.svg";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import Vague from "../components/Vague";

const raisons = [
    {
        titre: "Thérapie complète et efficace",
        icone: SVGTherapy,
        fond: "bg-vert",
        texte: <>…qui <strong>aide vraiment les personnes</strong>. Malgré mon scepticisme de départ (ce « truc » de
            bouger les yeux c’est bizarre quand même), je n’ai pu que m’incliner devant la solidité des effets
            cliniques positifs pour les patients.</>,
    },
    {
        titre: "Protocole solide",
        icone: SVGProtocol,
        fond: "bg-vert",
        texte: <>Les avancées thérapeutiques sont pour ainsi dire <strong>mesurables…</strong> C’est comme pour un
            pilote de rallye : s’il n’a pas d’abord confiance dans sa voiture, il ne pourra pas être performant dans
            sa conduite…</>,
    },
    {
        titre: "Études & recherches",
        icone: SVGStudies,
        fond: "bg-vertflash",
        texte: <>L’EMDR est la forme de thérapie qui, ces dernières années, a concentré <strong>le plus d’études et
            de recherches.</strong> Faire partie de la « communauté EMDR », c’est d’une part ne pas être seul et
            d’autre part avoir le sentiment de participer au sens de l’histoire…</>,
    },
    {
        titre: "Proximité avec le patient",
        icone: SVGProximity,
        fond: "bg-vertflash",
        texte: <>Être proche du patient (psychiquement et physiquement pendant les désensibilisations). <strong>Lui
            faire confiance, être dans l’espérance.</strong> En EMDR il n’est pas rare de prononcer des phrases comme
            « je sais que c’est dur. Vous faites un super boulot. Vous êtes capable de traverser tout cela ».</>,
    },
];

const Accueil = ({contenu}) => {
    return (
        <div className="flex flex-col pt-[90px] lg:pt-[125px]">
            <ScrollToTopOnMount/>

            {/*BANDEAU D'ACCUEIL : le poème d'Éluard reste le cœur de la page*/}
            <section className="relative min-h-[620px] lg:min-h-[640px] overflow-hidden flex">
                <img className="absolute inset-0 w-full h-full object-cover" {...img.randonneurcouple} sizes="100vw"
                     fetchpriority="high" decoding="async"
                     alt="deux randonneurs se tapent dans la main au sommet d’une montagne"/>
                <div className="absolute inset-0 bg-black/40"/>
                <div className="relative w-full flex flex-col items-center justify-center text-center px-6 pt-10 pb-16 lg:pb-20">
                    <span className="bg-orange text-white uppercase tracking-[0.2em] font-medium text-sm lg:text-base px-4 py-1 mb-6">
                        Bienvenue
                    </span>
                    <figure className="max-w-4xl">
                        <blockquote
                            className="poeme font-title italic text-white text-base lg:text-[22px] leading-relaxed drop-shadow-md grid gap-x-12 gap-y-0 md:grid-cols-2 md:text-left">
                            <p>
                                « La nuit n’est jamais complète.<br/>
                                Il y a toujours puisque je le dis,<br/>
                                Puisque je l’affirme,<br/>
                                Au bout du chagrin,<br/>
                                une fenêtre ouverte,<br/>
                                une fenêtre éclairée.<br/>
                                Il y a toujours un rêve qui veille,
                            </p>
                            <p>
                                Désir à combler,<br/>
                                faim à satisfaire,<br/>
                                un cœur généreux,<br/>
                                une main tendue,<br/>
                                une main ouverte,<br/>
                                des yeux attentifs,<br/>
                                une vie : la vie à se partager. »
                            </p>
                        </blockquote>
                        <figcaption className="mt-4 text-white/90 text-sm drop-shadow">
                            Paul Éluard, extrait du recueil <cite>Derniers poèmes d’amour</cite> (écrit en 1951)
                        </figcaption>
                    </figure>
                    <h1 className="mt-8 text-white font-classic font-semibold text-sm lg:text-base uppercase tracking-wide drop-shadow">
                        {contenu.titre}
                    </h1>
                    <NavLink to="/methode" className="btn btn-menthe mt-6">{contenu.bouton}</NavLink>
                </div>
                <Vague/>
            </section>

            {/*POURQUOI J'AIME ÊTRE THÉRAPEUTE EMDR*/}
            <section className="container mx-auto max-w-6xl px-4 pt-10 lg:pt-14">
                <h2 className="titre-section titre-centre mb-10">Pourquoi j’aime être thérapeute EMDR ?</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    {raisons.map((r) => (
                        <div key={r.titre} className="carte flex flex-col sm:flex-row gap-5 items-start">
                            <div className={`shrink-0 flex items-center justify-center h-16 w-16 rounded-full ${r.fond}`}>
                                <img src={r.icone} alt="" aria-hidden="true" className="h-9 w-9"/>
                            </div>
                            <div>
                                <h3 className="carte-titre mb-2">{r.titre}</h3>
                                <p>{r.texte}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/*CONTENU*/}
            <section className="container mx-auto max-w-6xl px-4 pt-14 lg:pt-16">
                <h2 className="titre-section mb-5">Dire ce qui fait souffrir</h2>
                <p className="mb-6">
                    J’utilise régulièrement 2 métaphores pour rendre concret mon propos : <span
                    className="font-semibold text-vert">le soleil et le lac gelé</span> ou
                    alors <span className="font-semibold text-vert">le thérapeute-sherpa</span> :
                </p>

                <div className="grid gap-8">
                    <div className="flex flex-col-reverse lg:flex-row items-center gap-6">
                        <p>
                            <span className="font-semibold text-vert">« Le soleil et le lac gelé »</span> : le mal-être
                            psychologique s’apparente à un lac gelé. Tout a l’air mort, triste et figé à l’extérieur.
                            Mais faites un trou dans la glace et vous pourrez constater que les poissons, eux, sont bien
                            vivants. Le thérapeute est là pour être le soleil. Progressivement la neige fond et tout
                            change alors que fondamentalement c’est toujours le même endroit… C’est d’ailleurs une
                            phrase que les patients utilisent en fin de traitement : c’est bizarre, rien n’a changé mais
                            tout a changé. À moi d’ajouter : « et vous allez mieux ? ». Et au patient de répondre dans
                            un sourire : « oui je vais mieux ! ».
                        </p>
                        <img {...img.soleillacgele} loading="lazy" decoding="async" className="w-full lg:w-auto lg:h-[200px] rounded-[10px] object-cover"
                             alt="soleil au-dessus d'un lac gelé avec un enfant qui joue"/>
                    </div>
                    <div className="flex flex-col lg:flex-row items-center gap-6">
                        <img {...img.sherpa} loading="lazy" decoding="async" className="w-full lg:w-auto lg:h-[200px] rounded-[10px] object-cover"
                             alt="sherpas qui portent des sacs en haute montagne"/>
                        <p>
                            <span className="font-semibold text-vert">« Le thérapeute-sherpa »</span> : résoudre ses
                            traumas c’est comme une expédition en haute montagne. D’une part il faut y être préparé et
                            d’autre part il faut être accompagné de quelqu’un qui connaît la montagne. Le sherpa ne fait
                            pas à la place de l’alpiniste. Simplement il a l’expérience et le recul nécessaires pour
                            pouvoir guider l’ascension. En EMDR c’est vous qui allez tenter l’exploit… et je serai là à
                            vos côtés pour vous guider.
                        </p>
                    </div>
                </div>

                <h2 className="titre-section mt-14 mb-5">Augmenter leurs ressources</h2>
                <p className="mb-3">
                    Il est communément admis qu’à un psy « on vient dire ses problèmes ». On vient parler de ce qui ne
                    va pas. Je me rappelle avoir été très étonné lorsqu’en formation EMDR le formateur a commencé par
                    me demander : <em>« quelles étaient les ressources de mon patient ? »</em>. Surpris, je tentai
                    d’exposer la problématique du patient, ses symptômes, etc. Têtu, le formateur enchaîna : <em>« donc
                    votre patient est perturbé : qu’avez-vous mis en place pour le stabiliser émotionnellement ? »</em>.
                </p>
                <p className="mb-6">
                    Ce fut une grande leçon clinique pour moi : si la thérapie c’est pouvoir enfin dire ce qui ne va
                    pas, c’est tout autant améliorer et agrandir ce qui fonctionne déjà…
                </p>
                <div className="encadre">
                    <h3 className="sous-titre mb-2">Exemple</h3>
                    <p className="mb-3">
                        Accrochez-vous : un champion de tennis joue son premier match à Roland-Garros dans une
                        semaine… Il possède un super coup droit mais un mauvais revers. À votre avis, quel coup son
                        entraîneur va-t-il lui faire travailler pendant sa semaine de préparation ? 90 % des personnes
                        répondent : son revers. Comprenons : travaillons ce qui ne va pas. Et pourtant c’est bien le
                        coup droit que le joueur doit travailler.
                    </p>
                    <p className="mb-3">
                        En effet, en une semaine le joueur ne va pas magiquement améliorer son coup faible. C’est un
                        travail de longue haleine à faire pendant la période foncière, quand le joueur a du temps et ne
                        joue pas en tournoi. Pire, le joueur peut totalement perdre confiance en lui, focaliser sur le
                        fait que son revers est nul, etc. Alors que travailler son coup droit va lui faire prendre
                        confiance en lui.
                    </p>
                    <p>
                        D’ailleurs il s’agira au niveau tactique pour le joueur de se retrouver dans des schémas de jeu
                        où il a le plus de coups droits possibles à jouer… Parce que c’est là où il est le plus efficace
                        (travail d’ouverture de zone et de décalage coup droit). Bien entendu, le revers sera à
                        travailler, mais pas tout de suite.
                    </p>
                </div>

                <h2 className="titre-section mt-14 mb-5">EMDR et psychanalyse : complémentaires ou opposées ?</h2>
                <p className="mb-3">
                    En tant que psychanalyste je peux m’y retrouver. L’EMDR c’est comme une grande maison partagée : il
                    y a un règlement intérieur que l’on se doit de suivre, après chacun est libre et choisit la chambre
                    qu’il préfère.
                </p>
                <p className="mb-3">
                    J’ai accès à des associations libres d’une grande clarté. Pendant les phases de désensibilisation
                    il est demandé d’intervenir le moins possible, de ne pas influencer, de laisser faire.
                </p>
                <p>
                    Cela rejoint une intuition clinique qui se vérifie : plus on est près du corps, au niveau des
                    affects, et mieux ça marche… C’est inscrit dans l’ADN des êtres humains : nous avons besoin de voir
                    pour croire. Donc pour qu’une croyance positive s’installe il faut d’abord la faire ressentir dans
                    le corps. Et ce n’est pas toujours facile…
                </p>
            </section>

            {/*À PROPOS*/}
            <section className="bg-orangePale mt-16 lg:mt-20 py-14 lg:py-16">
                <div className="container mx-auto max-w-6xl px-4">
                    <h2 className="titre-section mb-6">Étienne Duménil</h2>
                    <p className="mb-3">
                        Vous trouverez sur ce site différentes informations et cas cliniques concernant l’approche de
                        la thérapie EMDR. La rédaction du contenu n’engage que son auteur. L’objectif de ce site n’est
                        certainement pas de constituer une boîte à outils pour que vous puissiez pratiquer l’EMDR tout
                        seul chez vous <NavLink to="/faq" className="font-semibold text-vert underline">(cf. la FAQ : peut-on
                        pratiquer seul ?)</NavLink>. S’il existe un savoir sur la psychologie (il existe bien des facs
                        de psycho 😀), rien ne remplace l’expérience de la thérapie. Une thérapie, c’est la rencontre
                        entre un praticien dûment formé <NavLink to="/faq" className="font-semibold text-vert underline">(cf.
                        la FAQ : qui peut pratiquer ?)</NavLink> et un patient qui a envie de guérir… et qui possède en
                        lui les ressources pour guérir.
                    </p>
                    <p className="mb-8">
                        Je m’appelle <span className="font-semibold text-bleu">Étienne Duménil</span> et je suis
                        psychologue clinicien, psychanalyste et thérapeute EMDR. J’exerce à Paris 9e
                        (Madeleine / Saint-Lazare / Opéra) et à Pontoise dans le 95. Vous trouverez toutes les
                        informations nécessaires sur ma pratique sur mon site principal.
                    </p>
                    <a className="btn btn-canard" href="https://www.psy95.paris" rel="noopener noreferrer"
                       target="_blank">
                        Découvrir www.psy95.paris
                    </a>
                </div>
            </section>
        </div>
    );
};

export default avecContenu(Accueil, "accueil", contenuAccueil, chargerAccueil);
