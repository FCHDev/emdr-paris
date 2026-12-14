import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE, infosPage } from "../seo";

// Met à jour le titre de l'onglet, la description et l'adresse canonique lors de la navigation
// dans le site (le HTML de chaque page les contient déjà dès le chargement, grâce au prérendu).
const majMeta = (selecteur, attribut, valeur) => {
    const el = document.head.querySelector(selecteur);
    if (el) el.setAttribute(attribut, valeur);
};

export default function Seo() {
    const { pathname } = useLocation();
    useEffect(() => {
        const { title, description } = infosPage(pathname);
        const url = SITE.url + (pathname.replace(/\/+$/, "") || "/");
        document.title = title;
        majMeta('meta[name="description"]', "content", description);
        majMeta('link[rel="canonical"]', "href", url);
        majMeta('meta[property="og:title"]', "content", title);
        majMeta('meta[property="og:description"]', "content", description);
        majMeta('meta[property="og:url"]', "content", url);
    }, [pathname]);
    return null;
}
