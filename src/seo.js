// Référencement : titre et description de chaque page, utilisés
// - au build, pour écrire le HTML de chaque page (scripts/prerender.mjs) ;
// - dans le navigateur, pour mettre à jour l'onglet lors de la navigation (composant Seo).
// Titres : 50 à 60 caractères environ. Descriptions : 140 à 160 caractères environ.

export const SITE = {
    url: "https://therapieemdr.fr",
    nom: "Étienne Duménil, psychologue EMDR",
    image: "/img/hero/randonneurcouple-1024.webp",
};

export const pages = {
    "/": {
        title: "Psychologue EMDR à Paris 9 et Pontoise | Étienne Duménil",
        description: "Étienne Duménil, psychologue clinicien et thérapeute EMDR, vous reçoit à Paris 9 (Madeleine, Saint-Lazare) et à Pontoise (95) pour traiter traumatismes et souffrances psychiques.",
    },
    "/methode": {
        title: "La méthode EMDR expliquée simplement | Étienne Duménil",
        description: "Qu’est-ce que la méthode EMDR ? Comment une expérience de vie non digérée s’encode (images, pensées, émotions, sensations) et comment la thérapie la retraite.",
    },
    "/huitphases": {
        title: "Les 8 phases du protocole EMDR | Étienne Duménil",
        description: "Anamnèse, préparation, évaluation, désensibilisation, installation, bilan corporel, clôture, réévaluation : les 8 phases du protocole EMDR détaillées.",
    },
    "/emdrefficace": {
        title: "Pourquoi l’EMDR est-il efficace ? | Étienne Duménil",
        description: "Comment fonctionne l’EMDR : le désir de changement, le traitement de l’information par le cerveau et les 3 temps du traitement, passé, présent et futur.",
    },
    "/emdrdecouvert": {
        title: "Comment l’EMDR a-t-il été découvert ? | Étienne Duménil",
        description: "L’histoire de l’EMDR, découvert par la psychologue Francine Shapiro en 1987, et son développement en une psychothérapie reconnue du trauma.",
    },
    "/traumatisme": {
        title: "Faut-il revivre son trauma pour s’en libérer ? | EMDR",
        description: "En EMDR, faut-il revivre son traumatisme pour s’en débarrasser ? Comment la thérapie permet de retraiter un souvenir douloureux sans s’y noyer.",
    },
    "/bougerlesyeux": {
        title: "EMDR : juste bouger les yeux ? | Étienne Duménil",
        description: "Les mouvements oculaires sont-ils toute la thérapie EMDR ? Le rôle des stimulations bilatérales alternées et ce qui se joue vraiment en séance.",
    },
    "/indication-clinique": {
        title: "L’EMDR est-il fait pour moi ? | Étienne Duménil",
        description: "Indications de la thérapie EMDR, effets secondaires et contre-indications : ce qu’il faut savoir avant de commencer, expliqué par un psychologue EMDR.",
    },
    "/faq": {
        title: "Questions fréquentes sur l’EMDR : durée, tarifs | Étienne Duménil",
        description: "Durée d’une thérapie EMDR, tarifs des séances (90 € et 140 €), remboursement, qui peut pratiquer : les réponses d’Étienne Duménil, psychologue.",
    },
    "/dico": {
        title: "Dico EMDR : cognition négative, trauma | Étienne Duménil",
        description: "Le vocabulaire de la thérapie EMDR expliqué simplement : cognition négative, trauma simple et trauma complexe.",
    },
    "/contact": {
        title: "Prendre rendez-vous, EMDR Paris 9 et Pontoise | Étienne Duménil",
        description: "Prendre rendez-vous avec Étienne Duménil, psychologue EMDR, au cabinet de Paris 9 (Madeleine, Saint-Lazare, Opéra) ou de Pontoise (95). Tél. 06 33 54 45 82.",
    },
    "/mentions-legales": {
        title: "Mentions légales | Étienne Duménil, psychologue EMDR",
        description: "Mentions légales du site therapieemdr.fr d’Étienne Duménil, psychologue clinicien et thérapeute EMDR.",
    },
};

export const page404 = {
    title: "Page introuvable | Étienne Duménil, psychologue EMDR",
    description: "Cette page n’existe pas ou a été déplacée.",
};

export const infosPage = (chemin) => pages[chemin.replace(/\/+$/, "") || "/"] || page404;
