import { defineConfig } from "tinacms";

// Prototype : une seule collection (Accueil), un seul fichier de contenu.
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
                ui: {
                    allowedActions: { create: false, delete: false },
                    router: () => "/",
                },
                fields: [
                    { type: "string", name: "titre", label: "Titre sous le poème" },
                    { type: "string", name: "bouton", label: "Texte du bouton" },
                ],
            },
        ],
    },
});
