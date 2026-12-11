import { defineConfig } from "tinacms";

// Champs « texte riche » : barre d'outils réduite (gras, italique, lien) pour garder le style du site.
const texte = (name, label, description) => ({
    type: "rich-text", name, label, description,
    toolbarOverride: ["bold", "italic", "link"],
});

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
