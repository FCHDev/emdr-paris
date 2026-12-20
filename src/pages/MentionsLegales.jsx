import React from 'react';
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";

const titleClass = "sous-titre pt-6 pb-3";
const textClass = "pb-3";

const MentionsLegales = () => {
    return (
        <div className="flex flex-col pt-[90px] lg:pt-[125px]">
            <ScrollToTopOnMount/>
            <div className="container mx-auto font-classic mt-10 mb-16 lg:mb-24 px-4 max-w-screen-md">
                <h1 className="titre-section pt-6 mb-8 !text-[34px] lg:!text-[40px]">
                    Mentions légales
                </h1>

                <h2 className={titleClass}>Éditeur du site</h2>
                <p className={textClass}>
                    Étienne Duménil, psychologue clinicien, psychanalyste<br/>
                    Cabinets : 6 rue des Maréchaux, 95300 Pontoise et 9 rue Godot de Mauroy, 75009 Paris<br/>
                    Email : <a className="text-vert font-semibold" href="mailto:etiennedumenil@gmail.com">etiennedumenil@gmail.com</a><br/>
                    Téléphone : <a className="text-vert font-semibold" href="tel:+33633544582">06 33 54 45 82</a><br/>
                    Numéro SIRET : 525 043 402 00045<br/>
                    Numéro RPPS : 10008900598<br/>
                    Numéro ADELI : 75 93 3363 6<br/>
                    Directeur de la publication : Étienne Duménil
                </p>

                <h2 className={titleClass}>Réalisation</h2>
                <p className={textClass}>François Chevalier</p>

                <h2 className={titleClass}>Hébergement</h2>
                <p className={textClass}>
                    Netlify, Inc.<br/>
                    101 2nd Street, San Francisco, CA 94105, États-Unis<br/>
                    <a className="text-vert font-semibold" href="https://www.netlify.com" target="_blank"
                       rel="noopener noreferrer">www.netlify.com</a>
                </p>

                <h2 className={titleClass}>Données personnelles</h2>
                <p className={textClass}>
                    Les informations transmises via le formulaire de contact (nom, prénom, email, téléphone,
                    message) sont utilisées uniquement pour répondre à votre demande de consultation. Elles ne
                    sont ni cédées ni revendues, et ne sont conservées que le temps nécessaire au traitement de
                    votre demande.
                </p>
                <p className={textClass}>
                    Conformément au Règlement général sur la protection des données (RGPD), vous disposez d’un droit
                    d’accès, de rectification et de suppression de vos données. Pour l’exercer, contactez
                    Étienne Duménil par téléphone ou par email à etiennedumenil@gmail.com. Vous pouvez également adresser
                    une réclamation à la CNIL (www.cnil.fr).
                </p>

                <h2 className={titleClass}>Cookies</h2>
                <p className={textClass}>
                    Ce site ne dépose aucun cookie de mesure d’audience ni de publicité.
                </p>

                <h2 className={titleClass}>Propriété intellectuelle</h2>
                <p className={textClass}>
                    L’ensemble des textes de ce site est la propriété d’Étienne Duménil. Toute reproduction sans
                    autorisation préalable est interdite.
                </p>
            </div>
        </div>
    );
};

export default MentionsLegales;
