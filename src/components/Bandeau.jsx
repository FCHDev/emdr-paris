import React, { useEffect, useState } from "react";
import reglages from "../../content/reglages.json";
import { avecContenu, champ } from "../contenu/avecContenu";

// Bandeau d'information (congés, absence…), activé depuis l'éditeur TinaCMS.
// Affiché en bas de toutes les pages ; le visiteur peut le fermer (mémorisé pendant sa visite).
const chargerReglages = () =>
    import("../../tina/__generated__/client").then(({ default: client }) =>
        client.queries.reglages({ relativePath: "reglages.json" }));

const lireFerme = (message) => {
    try { return sessionStorage.getItem("bandeau-ferme") === message; } catch { return false; }
};

const Bandeau = ({contenu}) => {
    const { actif, message } = contenu.bandeau || {};
    // Lu après le premier affichage, pour que le HTML prérendu et le navigateur concordent.
    const [ferme, setFerme] = useState(true);
    useEffect(() => { setFerme(lireFerme(message)); }, [message]);
    if (!actif || !message || ferme) return null;

    const fermer = () => {
        try { sessionStorage.setItem("bandeau-ferme", message); } catch { /* navigation privée */ }
        setFerme(true);
    };

    return (
        <div role="status" className="fixed inset-x-0 bottom-0 z-40 p-3 sm:p-4 pointer-events-none">
            <div className="pointer-events-auto mx-auto max-w-3xl flex items-start gap-3 rounded-[10px] bg-bleu text-white
                            shadow-lg px-5 py-4 font-classic text-sm sm:text-base">
                <p className="flex-1" data-tina-field={champ(contenu.bandeau, "message")}>{message}</p>
                <button type="button" onClick={fermer} aria-label="Fermer le message"
                        className="shrink-0 -mr-1 -mt-1 h-8 w-8 rounded-full text-xl leading-none hover:bg-white/15">×</button>
            </div>
        </div>
    );
};

export default avecContenu(Bandeau, "reglages", reglages, chargerReglages);
