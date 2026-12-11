import React from 'react';
import imageClinique from "../assets/images/ruralfindete.jpeg";
import ScrollToTopOnMount from "../components/ScrollToTopOnMount";
import PageHero from "../components/PageHero";

const EmdrClinique = () => {
    return (
        <div className="flex flex-col pt-[90px] lg:pt-[125px]">
            <ScrollToTopOnMount />
            <PageHero image={imageClinique} alt="chemin de campagne bordé d’arbres en fin d’été">Est-ce que l'EMDR est fait pour moi ?</PageHero>

            <div className="container mx-auto max-w-6xl flex font-classic mt-4">
                <div className="w-full px-4 flex flex-col">
                    <h2 className="titre-section mt-12 mb-5">
                        EMDR : Pour quelles indications cliniques ?
                    </h2>
                    <p className="pb-3">
                        C’est vous qui activez le processus de guérison. Vous en gardez le contrôle exclusif. Rien ne se
                        fait « à votre insu ». <br/>
                        D’ailleurs, nous déciderons ensemble d’un « signal stop » qui vous
                        permettra de suspendre à tout moment ce qui en train de se passer (si vous sortez de votre
                        fenêtre de tolérance).
                    </p>
                    <h2 className="titre-section mt-12 mb-5">
                        EMDR : Effets secondaires et contre-indications
                    </h2>
                    <p className="pb-3">
                        Il n’y en pas à proprement parler. Il existe tout une série de protocoles qui s’adapte à la
                        situation clinique du patient. Le tout est que le thérapeute soit bien formé à ce type
                        d’intervention. En cela, en cas de traumas complexes, de troubles graves de la personnalité avec
                        risques dissociatifs, on orientera le patient chez un thérapeute EMDR chevronné. <br/><br/>
                        <span className="font-semibold">Un point d’attention tout de même :</span> <br/>
                        Les personnes qui ont eu un trauma neurologique (attention aux crises d’épilepsie) <br/>
                        Les femmes enceintes, au début on évite (principe de précaution)
                    </p>
                    <h2 className="titre-section mt-12 mb-5">
                        Est-ce que l’EMDR fonctionne sur tout le monde ?
                    </h2>
                    <p className="pb-3">
                        Méthode profondément respectueuse de l’être humain, de son intimité et de son originalité.
                        Méthode complète qui allie la parole au corps. Tout est fait dans le dispositif EMDR pour que le
                        patient puisse « sortir de sa tête » et « aller dans son corps » en ressentant ses
                        affects. <br/><br/>
                        <span
                            className="italic">« Guérir les traumatismes à vue d’œil…mais pas en un clin d’œil 😉 ! »</span>
                    </p>
                    <h2 className="titre-section mt-12 mb-5">
                        Quels sont les bienfaits de l'EMDR ?
                    </h2>
                    <p className="pb-3">
                        Pouvoir se dire que l’on peut guérir, que l’on n’a pas à souffrir indéfiniment du passé
                        (d’ailleurs les dernières avancées en neuroscience insistent sur la plasticité formidable du
                        cerveau avec la création de nouvelles synapses, ce qui vient contredire toutes velléités de faire
                        du passé une trace indélébile à jamais).
                    </p>
                </div>
            </div>
        </div>
    );
};

export default EmdrClinique;