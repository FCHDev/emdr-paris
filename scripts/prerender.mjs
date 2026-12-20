// Prérendu : après `vite build` (site) et `vite build --ssr` (rendu serveur), écrit dans build/
// le HTML complet de chaque page, avec titre, description, adresse canonique, aperçus de partage
// et données structurées (schema.org). Génère aussi build/404.html et build/sitemap.xml.
//
// Pourquoi : les robots des moteurs d'IA (ChatGPT, Claude, Perplexity…) n'exécutent pas le
// JavaScript. Sans ce HTML, ils ne voient qu'une page vide.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const build = path.join(racine, "build");
const ssr = await import(pathToFileURL(path.join(racine, "build-ssr", "entry-server.mjs")).href);
const { render, routes, seoPages, page404, SITE } = ssr;
const faq = JSON.parse(fs.readFileSync(path.join(racine, "content", "faq.json"), "utf8"));

const gabarit = fs.readFileSync(path.join(build, "index.html"), "utf8");
const echapper = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const url = (chemin) => SITE.url + (chemin === "/" ? "/" : chemin);

// Texte brut d'un champ markdown de Tina (pour les données structurées de la FAQ).
const texteBrut = (md) => md
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*(.+?)\*\*|__(.+?)__/g, "$1$2")
    .replace(/\*(.+?)\*|_(.+?)_/g, "$1$2")
    .replace(/\\\n/g, "\n").replace(/\\(.)/g, "$1")
    .replace(/[ \t]+\n/g, "\n").trim();

// --- Données structurées -------------------------------------------------------------------
const ID = { personne: SITE.url + "/#etienne-dumenil", site: SITE.url + "/#site",
    paris: SITE.url + "/#cabinet-paris", pontoise: SITE.url + "/#cabinet-pontoise" };
const telephone = "+33633544582";

const cabinet = (id, nom, rue, cp, ville, lat, lon, ficheGoogle) => ({
    "@type": "MedicalBusiness",
    "@id": id,
    name: nom,
    url: url("/contact"),
    telephone,
    image: SITE.url + SITE.image,
    priceRange: "90 € – 140 €",
    address: { "@type": "PostalAddress", streetAddress: rue, postalCode: cp, addressLocality: ville, addressCountry: "FR" },
    geo: { "@type": "GeoCoordinates", latitude: lat, longitude: lon },
    hasMap: ficheGoogle,
    sameAs: [ficheGoogle],
    founder: { "@id": ID.personne },
});

const grapheCommun = [
    {
        "@type": "WebSite", "@id": ID.site, url: url("/"), name: "Thérapie EMDR, Étienne Duménil",
        inLanguage: "fr-FR", publisher: { "@id": ID.personne },
    },
    {
        "@type": "Person", "@id": ID.personne, name: "Étienne Duménil",
        jobTitle: "Psychologue clinicien, psychanalyste et thérapeute EMDR",
        url: url("/"), telephone,
        sameAs: ["https://www.psy95.paris"],
        email: "etiennedumenil@gmail.com",
        identifier: [
            { "@type": "PropertyValue", propertyID: "RPPS", value: "10008900598" },
            { "@type": "PropertyValue", propertyID: "ADELI", value: "759333636" },
        ],
        hasCredential: [
            {
                "@type": "EducationalOccupationalCredential",
                name: "Master de psychologie, spécialité psychologie clinique et psychopathologie",
                credentialCategory: "Diplôme national de master",
                dateCreated: "2010",
                recognizedBy: { "@type": "CollegeOrUniversity", name: "Université Paris VII (Paris Diderot)" },
            },
            {
                "@type": "EducationalOccupationalCredential",
                name: "Formation initiale à la thérapie EMDR (niveaux 1 et 2, avec supervisions)",
                credentialCategory: "Formation professionnelle",
                dateCreated: "2021-03-03",
                recognizedBy: { "@type": "Organization", name: "Institut Français d’EMDR", url: "https://www.ifemdr.fr" },
            },
        ],
        alumniOf: { "@type": "CollegeOrUniversity", name: "Université Paris VII (Paris Diderot)" },
        knowsAbout: ["EMDR", "Psychothérapie", "Psychanalyse", "Psychotraumatologie"],
        knowsLanguage: "fr",
        workLocation: [{ "@id": ID.paris }, { "@id": ID.pontoise }],
    },
    cabinet(ID.paris, "Étienne Duménil, psychologue EMDR à Paris 9 (Madeleine / Saint-Lazare / Opéra)",
        "9 rue Godot de Mauroy", "75009", "Paris", 48.870824, 2.326739,
        "https://maps.google.com/?cid=2730837982188358578"),
    cabinet(ID.pontoise, "Étienne Duménil, psychologue EMDR à Pontoise (Val-d’Oise)",
        "6 rue des Maréchaux", "95300", "Pontoise", 49.04874, 2.091393,
        "https://maps.google.com/?cid=5356701721949638462"),
];

const grapheFaq = {
    "@type": "FAQPage", "@id": url("/faq") + "#faq",
    mainEntity: faq.questions.map((q) => ({
        "@type": "Question", name: q.question,
        acceptedAnswer: { "@type": "Answer", text: texteBrut(q.reponse) },
    })),
};

const jsonLd = (chemin) => {
    const graphe = [...grapheCommun,
        { "@type": "WebPage", "@id": url(chemin) + "#page", url: url(chemin), name: seoPages[chemin].title,
          description: seoPages[chemin].description, inLanguage: "fr-FR", isPartOf: { "@id": ID.site },
          about: { "@id": ID.personne } }];
    if (chemin === "/faq") graphe.push(grapheFaq);
    // « < » échappé pour qu'aucun texte ne puisse fermer la balise <script>.
    return JSON.stringify({ "@context": "https://schema.org", "@graph": graphe }).replace(/</g, "\\u003c");
};

// --- Écriture des pages ---------------------------------------------------------------------
const tete = ({ title, description }, chemin, indexer = true) => {
    const lignes = [
        `<title>${echapper(title)}</title>`,
        `<meta name="description" content="${echapper(description)}"/>`,
    ];
    if (!indexer) {
        lignes.push(`<meta name="robots" content="noindex"/>`);
    } else {
        lignes.push(
            `<link rel="canonical" href="${url(chemin)}"/>`,
            `<meta property="og:type" content="website"/>`,
            `<meta property="og:locale" content="fr_FR"/>`,
            `<meta property="og:site_name" content="Thérapie EMDR, Étienne Duménil"/>`,
            `<meta property="og:title" content="${echapper(title)}"/>`,
            `<meta property="og:description" content="${echapper(description)}"/>`,
            `<meta property="og:url" content="${url(chemin)}"/>`,
            `<meta property="og:image" content="${SITE.url + SITE.image}"/>`,
            `<meta name="twitter:card" content="summary_large_image"/>`,
            `<script type="application/ld+json">${jsonLd(chemin)}</script>`,
        );
    }
    return lignes.map((l) => "    " + l).join("\n");
};

const page = (htmlApp, meta, chemin, indexer) => {
    let html = gabarit
        .replace(/\s*<meta\s+name="title"[\s\S]*?\/>/, "")
        .replace(/\s*<meta\s+name="description"[\s\S]*?\/>/, "")
        .replace(/<title>[\s\S]*?<\/title>/, tete(meta, chemin, indexer).trimStart())
        .replace('<div id="root"></div>', `<div id="root">${htmlApp}</div>`)
        .replace(/\s*<noscript>[\s\S]*?<\/noscript>/, "");
    if (!html.includes(htmlApp)) throw new Error("Injection du contenu impossible pour " + chemin);
    return html;
};

let total = 0;
for (const chemin of routes) {
    const htmlApp = await render(chemin);
    const fichier = chemin === "/" ? "index.html" : chemin.slice(1) + ".html";
    fs.writeFileSync(path.join(build, fichier), page(htmlApp, seoPages[chemin], chemin, true));
    total++;
}
fs.writeFileSync(path.join(build, "404.html"), page(await render("/page-introuvable"), page404, "/", false));

// --- Plan du site ---------------------------------------------------------------------------
const aujourdhui = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((c) => `  <url><loc>${url(c)}</loc><lastmod>${aujourdhui}</lastmod></url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(build, "sitemap.xml"), sitemap);
// Règles Netlify : chaque adresse sert son fichier HTML (règles explicites, pour ne pas dépendre
// des réglages d'URL de Netlify) ; une adresse avec « / » final est redirigée vers la version sans.
// Toute autre adresse reçoit build/404.html avec un vrai code 404.
const regles = routes.filter((c) => c !== "/").flatMap((c) => [`${c}/  ${c}  301`, `${c}  ${c}.html  200`]);
fs.writeFileSync(path.join(build, "_redirects"), regles.join("\n") + "\n");
fs.rmSync(path.join(racine, "build-ssr"), { recursive: true, force: true });

console.log(`Prérendu : ${total} pages + 404.html + sitemap.xml`);
