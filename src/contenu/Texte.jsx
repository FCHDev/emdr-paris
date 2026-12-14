import React from "react";
import { NavLink } from "react-router-dom";

// Mini-lecteur markdown (le format dans lequel Tina enregistre le texte riche dans les fichiers JSON) :
// paragraphes, **gras**, *italique* / _italique_, [lien](url), retour à la ligne (« \ » ou 2 espaces en fin de ligne).
const INLINE = /\\([\\`*_{}\[\]()#+\-.!>~|])|\*\*(.+?)\*\*|__(.+?)__|\*(.+?)\*|_(.+?)_|\[([^\]]+)\]\(([^)\s]+)\)/g;

function enLigne(texte, gras = false, italique = false) {
    const noeuds = [];
    const ajouter = (t, g = gras, it = italique) => { if (t) noeuds.push({ type: "text", text: t, bold: g, italic: it }); };
    let pos = 0;
    for (const m of texte.matchAll(INLINE)) {
        ajouter(texte.slice(pos, m.index));
        if (m[1] !== undefined) ajouter(m[1]);
        else if (m[2] !== undefined || m[3] !== undefined) noeuds.push(...enLigne(m[2] ?? m[3], true, italique));
        else if (m[4] !== undefined || m[5] !== undefined) noeuds.push(...enLigne(m[4] ?? m[5], gras, true));
        else noeuds.push({ type: "a", url: m[7], children: enLigne(m[6], gras, italique) });
        pos = m.index + m[0].length;
    }
    ajouter(texte.slice(pos));
    return noeuds;
}

function lireMarkdown(md) {
    return {
        type: "root",
        children: md.trim().split(/\n\s*\n/).map((bloc) => {
            const lignes = bloc.split("\n");
            // Liste à puces : chaque ligne commence par « - » ou « * ».
            if (lignes.every((l) => /^\s*[-*]\s+/.test(l))) {
                return { type: "ul", children: lignes.map((l) => ({ type: "li", children: enLigne(l.replace(/^\s*[-*]\s+/, "")) })) };
            }
            const enfants = [];
            lignes.forEach((ligne, i) => {
                const coupure = /(\\| {2,})$/.test(ligne);
                enfants.push(...enLigne(ligne.replace(/(\\| {2,})$/, "")));
                if (i < lignes.length - 1) enfants.push(coupure ? { type: "break" } : { type: "text", text: " " });
            });
            return { type: "p", children: enfants };
        }),
    };
}

// Affiche un champ « texte riche » de TinaCMS (paragraphes, gras, italique, liens, retours à la ligne).
// Accepte le markdown du fichier JSON (site public) ou l'arbre renvoyé par Tina (dans l'éditeur).
// Les classes permettent de garder le style propre à chaque bloc (ex. gras en vert dans les métaphores).
// Les liens internes (« /faq ») passent par le routeur, les liens externes s'ouvrent dans un nouvel onglet.
export default function Texte({ contenu, p = "mb-3 last:mb-0", gras, italique, lien = "font-semibold text-vert underline",
                                  liste = "list-disc pl-6 mb-3", element = "li", ...props }) {
    const arbre = typeof contenu === "string" ? lireMarkdown(contenu) : contenu;
    if (!arbre?.children) return null;

    const rendre = (n, i) => {
        switch (n.type) {
            case "text": {
                let el = n.text;
                if (n.italic) el = <em className={italique}>{el}</em>;
                if (n.bold) el = <strong className={gras}>{el}</strong>;
                return <React.Fragment key={i}>{el}</React.Fragment>;
            }
            case "break":
                return <br key={i}/>;
            case "a": {
                const enfants = (n.children || []).map(rendre);
                return n.url?.startsWith("/")
                    ? <NavLink key={i} to={n.url} className={lien}>{enfants}</NavLink>
                    : <a key={i} href={n.url} className={lien} target="_blank" rel="noopener noreferrer">{enfants}</a>;
            }
            case "p":
                return <p key={i} className={p}>{(n.children || []).map(rendre)}</p>;
            case "ul":
                return <ul key={i} className={liste}>{(n.children || []).map(rendre)}</ul>;
            case "ol":
                return <ol key={i} className="list-decimal pl-6 mb-3">{(n.children || []).map(rendre)}</ol>;
            case "li":
                return <li key={i} className={element === "li" ? undefined : element}>{(n.children || []).map(rendre)}</li>;
            case "lic":
                return <React.Fragment key={i}>{(n.children || []).map(rendre)}</React.Fragment>;
            default:
                return <React.Fragment key={i}>{(n.children || []).map(rendre)}</React.Fragment>;
        }
    };

    return <div {...props}>{arbre.children.map(rendre)}</div>;
}
