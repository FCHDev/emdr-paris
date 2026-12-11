import React from 'react';
import img from "../images";
import smartphone from "../assets/svg/telephone-call.svg";
import mail from "../assets/svg/mail.svg";

// Section "Deux lieux pour mieux vous recevoir" de la page Contact (reprise de psy95.paris/contact).
// Cartes OpenStreetMap : iframe chargée seulement quand on arrive dessus (loading="lazy").

const carteOsm = (lat, lon) => {
    const dLat = 0.0035, dLon = 0.0065;
    const bbox = [lon - dLon, lat - dLat, lon + dLon, lat + dLat].map((n) => n.toFixed(5)).join(",");
    return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
};

const cabinets = [
    {
        id: "pontoise",
        titre: "Psychologue Val d’Oise (95)",
        accroche: "Dans le cœur historique de Pontoise : accès direct pour le Val d’Oise et le sud de l’Oise.",
        acces: "À 2 min à pied de la gare, au niveau de la place Notre-Dame. Secteur de stationnement gratuit dans " +
            "la rue des Maréchaux. 3 parkings à 2 min à pied avec de nombreuses places disponibles (parking de la " +
            "gare, parking Notre-Dame, parking des Lavandières).",
        adresse: "6 rue des Maréchaux, 95300 Pontoise",
        lat: 49.04874,
        lon: 2.091393,
        photo: img.pontoise,
        cadrage: "center 30%",
        alt: "Pontoise vue depuis les bords de l’Oise, avec un peintre au chevalet sur le quai",
        credit: (
            <>
                Photo : <a href="https://commons.wikimedia.org/wiki/File:Pontoise,_les_bords_de_l%27Oise_et_un_peintre.jpg"
                           target="_blank" rel="noopener noreferrer">GoginkLobabi</a>,{" "}
                <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr" target="_blank"
                   rel="noopener noreferrer">CC BY-SA 4.0</a>, via Wikimedia Commons (recadrée)
            </>
        ),
    },
    {
        id: "paris",
        titre: "Psychologue Paris 9 (Madeleine / Saint-Lazare / Opéra)",
        accroche: "Au centre de Paris, dans le 9e, limitrophe du 8e. Au sein du triangle Madeleine / Saint-Lazare / Opéra.",
        acces: "La place de la Madeleine est à 1 min à pied, la gare Saint-Lazare et le RER A Auber sont à 5 min à pied.",
        adresse: "9 rue Godot de Mauroy, 75009 Paris",
        lat: 48.870824,
        lon: 2.326739,
        photo: img.madeleine,
        cadrage: "center 20%",
        alt: "façade de l’église de la Madeleine à Paris sous un ciel bleu",
        credit: (
            <>
                Photo : <a href="https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_fronton_madeleine_Paris.jpg"
                           target="_blank" rel="noopener noreferrer">Jebulon</a>, CC0, via Wikimedia Commons
            </>
        ),
    },
];

const NosCabinets = () => (
    <section className="container mx-auto max-w-6xl px-4 mt-8 lg:mt-12">
        <h2 className="titre-section mb-6">
            Deux lieux pour mieux vous recevoir : Paris 9 et dans le Val d’Oise (95)
        </h2>
        <p className="font-classic text-gray-700 mb-10">
            Je vous reçois à mes deux cabinets. Lieux sécurisés, confidentiels et pratiques d’accès.
        </p>

        {cabinets.map((c) => (
            <div key={c.id} className="mb-10 lg:mb-14">
                <article className="carte !p-0 overflow-hidden grid lg:grid-cols-2 mb-6">
                    <div className="p-6 lg:p-9 font-classic text-gray-700">
                        <h3 className="sous-titre !text-orange mb-5">{c.titre}</h3>
                        <p className="font-semibold text-bleu mb-4">{c.accroche}</p>
                        <p className="mb-4">{c.acces}</p>
                        <p className="text-sm">
                            <span className="font-semibold">{c.adresse}</span>
                            {" · "}
                            <a className="underline text-vert"
                               href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(c.adresse)}`}
                               target="_blank" rel="noopener noreferrer">Itinéraire</a>
                        </p>
                    </div>
                    <iframe
                        title={`Plan d’accès au cabinet : ${c.adresse}`}
                        src={carteOsm(c.lat, c.lon)}
                        loading="lazy"
                        className="w-full h-64 lg:h-full min-h-[260px] border-0"
                    />
                </article>

                <figure>
                    <img {...c.photo} alt={c.alt} style={{objectPosition: c.cadrage}} loading="lazy" decoding="async"
                         sizes="(min-width: 1152px) 1120px, 100vw"
                         className="w-full h-[220px] md:h-[320px] lg:h-[400px] object-cover rounded-[10px]"/>
                    <figcaption className="mt-2 text-right text-xs font-classic text-gray-500 [&_a]:underline">
                        {c.credit}
                    </figcaption>
                </figure>
            </div>
        ))}

        <div className="flex flex-col sm:flex-row justify-center gap-8 sm:gap-20 font-classic text-center">
            <a href="tel:+33633544582" className="group flex flex-col items-center gap-3">
                <span className="flex items-center justify-center w-14 h-14 rounded-full bg-vert group-hover:bg-vertflash transition">
                    <img src={smartphone} alt="" aria-hidden="true" className="h-6 w-6"/>
                </span>
                <span className="uppercase tracking-wide text-sm font-semibold text-bleu">Par téléphone</span>
                <span className="text-vert group-hover:underline">06 33 54 45 82</span>
            </a>
            <a href="mailto:etiennedumenil@gmail.com" className="group flex flex-col items-center gap-3">
                <span className="flex items-center justify-center w-14 h-14 rounded-full bg-vert group-hover:bg-vertflash transition">
                    <img src={mail} alt="" aria-hidden="true" className="h-6 w-6"/>
                </span>
                <span className="uppercase tracking-wide text-sm font-semibold text-bleu">Par mail</span>
                <span className="text-vert group-hover:underline">etiennedumenil@gmail.com</span>
            </a>
        </div>
    </section>
);

export default NosCabinets;
