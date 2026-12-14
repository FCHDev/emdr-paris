import { defineConfig } from "tinacms";

// Champs « texte riche » : barre d'outils réduite (gras, italique, lien) pour garder le style du site.
const texte = (name, label, description) => ({
    type: "rich-text", name, label, description,
    toolbarOverride: ["bold", "italic", "link"],
});
// Variante avec liste à puces (listes à coches de la méthode et des phases).
const texteListe = (name, label, description) => ({ ...texte(name, label, description), toolbarOverride: ["bold", "italic", "link", "ul"] });
const ligne = (name, label, description) => ({ type: "string", name, label, description });

// Page simple : un fichier JSON, une adresse, des champs.
const page = (name, label, route, fields) => ({
    name, label, path: "content", format: "json", match: { include: name },
    ui: { allowedActions: { create: false, delete: false }, router: () => route },
    fields: [ligne("titre", "Titre du bandeau photo"), ...fields],
});
const GRAS_SOULIGNE = "Le texte en gras s’affiche en gras souligné.";

export default defineConfig({
    branch: process.env.TINA_BRANCH || process.env.HEAD || "main",
    clientId: process.env.TINA_CLIENT_ID || null,
    token: process.env.TINA_TOKEN || null,
    build: { outputFolder: "admin", publicFolder: "public" },
    media: { tina: { mediaRoot: "uploads", publicFolder: "public" } },
    schema: {
        collections: [
            {
                name: "accueil",
                label: "Page d’accueil",
                path: "content",
                format: "json",
                match: { include: "accueil" },
                ui: { allowedActions: { create: false, delete: false }, router: () => "/" },
                fields: [
                    { type: "string", name: "titre", label: "Titre sous le poème" },
                    { type: "string", name: "bouton", label: "Texte du bouton" },
                    { type: "string", name: "raisonsTitre", label: "Titre « Pourquoi j’aime… »" },
                    {
                        type: "object", name: "raisons", label: "Les 4 raisons (cartes)", list: true,
                        ui: { itemProps: (r) => ({ label: r?.titre }), max: 4, min: 4 },
                        fields: [
                            { type: "string", name: "titre", label: "Titre" },
                            texte("texte", "Texte"),
                        ],
                    },
                    {
                        type: "object", name: "souffrir", label: "Section « Dire ce qui fait souffrir »",
                        fields: [
                            { type: "string", name: "titre", label: "Titre" },
                            texte("intro", "Introduction", "Le texte en gras s’affiche en vert."),
                            texte("soleil", "Métaphore du soleil et du lac gelé", "Le texte en gras s’affiche en vert."),
                            texte("sherpa", "Métaphore du thérapeute-sherpa", "Le texte en gras s’affiche en vert."),
                        ],
                    },
                    {
                        type: "object", name: "ressources", label: "Section « Augmenter leurs ressources »",
                        fields: [
                            { type: "string", name: "titre", label: "Titre" },
                            texte("texte", "Texte"),
                            { type: "string", name: "exempleTitre", label: "Titre de l’encadré" },
                            texte("exemple", "Texte de l’encadré"),
                        ],
                    },
                    {
                        type: "object", name: "psychanalyse", label: "Section « EMDR et psychanalyse »",
                        fields: [
                            { type: "string", name: "titre", label: "Titre" },
                            texte("texte", "Texte"),
                        ],
                    },
                    {
                        type: "object", name: "apropos", label: "Section « À propos »",
                        fields: [
                            { type: "string", name: "titre", label: "Titre" },
                            texte("texte", "Texte", "Le texte en gras s’affiche en bleu."),
                            { type: "string", name: "bouton", label: "Texte du bouton vers psy95.paris" },
                        ],
                    },
                ],
            },
            {
                name: "faq",
                label: "FAQ",
                path: "content",
                format: "json",
                match: { include: "faq" },
                ui: { allowedActions: { create: false, delete: false }, router: () => "/faq" },
                fields: [
                    { type: "string", name: "titre", label: "Titre de la page" },
                    {
                        type: "object", name: "questions", label: "Questions", list: true,
                        ui: { itemProps: (q) => ({ label: q?.question }) },
                        fields: [
                            { type: "string", name: "question", label: "Question" },
                            texte("reponse", "Réponse", "Le texte en gras s’affiche en bleu."),
                        ],
                    },
                ],
            },
            page("methode", "EMDR · La méthode", "/methode", [
                ligne("sousTitre", "Titre de section"),
                texte("intro", "Introduction"),
                texteListe("encodage", "Liste « des informations s’encodent avec »", "Une ligne par élément, commençant par « ✓ »."),
                texte("apresListe", "Texte après la liste"),
                ligne("casTitre", "Titre de l’encadré avec photo"),
                texte("casTexte", "Texte de l’encadré avec photo"),
                texte("texte", "Texte principal", "Le texte en gras s’affiche souligné."),
                ligne("exempleTitre", "Titre de l’encadré « Exemple »"),
                texte("exempleTexte", "Texte de l’encadré « Exemple »", "Le texte en gras s’affiche souligné."),
                texte("conclusion", "Conclusion"),
            ]),
            page("phases", "EMDR · Les 8 phases", "/huitphases", [
                texte("intro", "Introduction"),
                {
                    type: "object", name: "phases", label: "Les phases", list: true,
                    description: "Le numéro de phase est ajouté automatiquement selon l’ordre.",
                    ui: { itemProps: (p) => ({ label: p?.titre }) },
                    fields: [ligne("titre", "Titre de la phase"), texteListe("texte", "Texte", GRAS_SOULIGNE)],
                },
            ]),
            page("efficace", "EMDR · Pourquoi est-il efficace ?", "/emdrefficace", [
                ligne("sousTitre", "Titre de section"),
                texte("intro", "Introduction", GRAS_SOULIGNE),
                {
                    type: "object", name: "actions", label: "Les 3 actions (cartes)", list: true,
                    ui: { itemProps: (a) => ({ label: a?.titre }), min: 3, max: 3 },
                    fields: [ligne("titre", "Titre"), texte("texte", "Texte")],
                },
                texte("tempsIntro", "Introduction des 3 temps", GRAS_SOULIGNE),
                {
                    type: "object", name: "temps", label: "Les temps du traitement (numérotés)", list: true,
                    ui: { itemProps: () => ({ label: "Temps du traitement" }) },
                    fields: [texte("texte", "Texte", "Le texte en gras s’affiche en gras.")],
                },
                texte("conclusion", "Conclusion"),
            ]),
            page("decouvert", "EMDR · Comment a-t-il été découvert ?", "/emdrdecouvert", [
                ligne("sousTitre", "Titre de section"),
                texte("texte", "Texte"),
                { type: "string", name: "reconnaissance", label: "Phrase en gras (reconnaissance)", ui: { component: "textarea" } },
                ligne("articleLegende", "Légende de l’article (sous la couverture)"),
                ligne("articleLien", "Lien de l’article"),
            ]),
            page("trauma", "EMDR · Faut-il revivre son trauma ?", "/traumatisme", [
                ligne("sousTitre1", "Titre de section 1"),
                texte("texte1", "Texte 1"),
                ligne("sousTitre2", "Titre de section 2"),
                texte("texte2", "Texte 2"),
                texte("encadre", "Encadré"),
                { type: "string", name: "cartesIntro", label: "Phrase avant les cartes", ui: { component: "textarea" } },
                {
                    type: "object", name: "cartes", label: "Cartes", list: true,
                    ui: { itemProps: (c) => ({ label: c?.titre }) },
                    fields: [ligne("titre", "Titre"), { type: "string", name: "texte", label: "Texte", ui: { component: "textarea" } }],
                },
                texte("texte3", "Texte après les cartes"),
                texte("conclusion", "Bandeau de conclusion"),
            ]),
            page("bouger", "EMDR · Juste bouger les yeux ?", "/bougerlesyeux", [
                ligne("sousTitre1", "Titre de section 1"),
                ligne("sigle", "Encadré : sigle"),
                ligne("sigleTraduction", "Encadré : traduction"),
                texte("intro", "Introduction"),
                ligne("sousTitre2", "Titre de section 2"),
                texte("recit", "Récit des séances", "Le texte en gras s’affiche en vert."),
                { type: "string", name: "citation", label: "Citation", ui: { component: "textarea" } },
                ligne("citationAuteur", "Auteur de la citation"),
                ligne("citationSource", "Source de la citation"),
                texte("conclusion", "Conclusion"),
            ]),
            page("clinique", "EMDR · Est-il fait pour moi ?", "/indication-clinique", [
                {
                    type: "object", name: "sections", label: "Sections", list: true,
                    ui: { itemProps: (s) => ({ label: s?.titre }) },
                    fields: [ligne("titre", "Titre"), texte("texte", "Texte")],
                },
            ]),
            page("dico", "Dico EMDR", "/dico", [
                {
                    type: "object", name: "entrees", label: "Définitions", list: true,
                    ui: { itemProps: (e) => ({ label: e?.titre }) },
                    fields: [ligne("titre", "Mot ou expression"), texte("texte", "Définition")],
                },
            ]),
            {
                name: "reglages",
                label: "Bandeau d’information",
                path: "content",
                format: "json",
                match: { include: "reglages" },
                ui: { allowedActions: { create: false, delete: false }, router: () => "/" },
                fields: [
                    {
                        type: "object", name: "bandeau", label: "Bandeau (congés, absence…)",
                        description: "S’affiche en bas de toutes les pages quand il est activé.",
                        fields: [
                            { type: "boolean", name: "actif", label: "Afficher le bandeau" },
                            { type: "string", name: "message", label: "Message", ui: { component: "textarea" } },
                        ],
                    },
                ],
            },
        ],
    },
});
