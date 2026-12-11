import React, { useEffect, useState } from "react";
import { useTina, tinaField } from "tinacms/dist/react";

// Attribut à poser sur un élément pour qu'un clic dessus, dans l'éditeur, ouvre le bon champ.
export const champ = (objet, nom, index) => (objet?._content_source ? tinaField(objet, nom, index) : undefined);

// Rend une page avec son contenu éditable (prop `contenu`).
// - Sur le site : contenu = JSON importé au build, aucun code Tina chargé.
// - Dans l'éditeur Tina (page affichée dans l'iframe de /admin) : on charge la requête
//   GraphQL de Tina, puis useTina répercute les modifications en direct.
const dansEditeur = typeof window !== "undefined" && window.parent !== window;

export function avecContenu(Page, nom, contenuStatique, chargerRequete) {
    if (!dansEditeur) {
        return (props) => <Page {...props} contenu={contenuStatique}/>;
    }
    const PageEditable = ({ requete, ...props }) => {
        const { data } = useTina(requete);
        return <Page {...props} contenu={data[nom]}/>;
    };
    return (props) => {
        const [requete, setRequete] = useState(null);
        useEffect(() => { chargerRequete().then(setRequete); }, []);
        return requete
            ? <PageEditable {...props} requete={requete}/>
            : <Page {...props} contenu={contenuStatique}/>;
    };
}
