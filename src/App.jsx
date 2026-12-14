import {Route, Routes} from 'react-router-dom';
import TopNavBanner from "./components/TopNavBanner";
import Navbar from "./components/Navbar";
import Bandeau from "./components/Bandeau";
import Accueil from "./pages/Accueil";
import React, {lazy, Suspense} from "react";
import Footer from "./components/Footer";
import BlocRdv from "./components/BlocRdv";
import Seo from "./components/Seo";
import PageIntrouvable from "./pages/PageIntrouvable";

// Le routeur est fourni par index.jsx (navigateur) ou entry-server.jsx (prérendu au build).

// Pages chargées à la demande (l'accueil reste dans le bundle principal).
const pages = {
    Contact: () => import("./pages/Contact"),
    Faq: () => import("./pages/Faq"),
    EmdrClinique: () => import("./pages/EmdrClinique"),
    BougerLesYeux: () => import("./pages/BougerLesYeux"),
    EmdrEfficace: () => import("./pages/EmdrEfficace"),
    EmdrDecouvert: () => import("./pages/EmdrDecouvert"),
    EmdrPhasesProtocol: () => import("./pages/EmdrPhasesProtocol"),
    EmdrMethode: () => import("./pages/EmdrMethode"),
    EmdrTrauma: () => import("./pages/EmdrTrauma"),
    Dico: () => import("./pages/Dico"),
    MentionsLegales: () => import("./pages/MentionsLegales"),
};
const Contact = lazy(pages.Contact);
const Faq = lazy(pages.Faq);
const EmdrClinique = lazy(pages.EmdrClinique);
const BougerLesYeux = lazy(pages.BougerLesYeux);
const EmdrEfficace = lazy(pages.EmdrEfficace);
const EmdrDecouvert = lazy(pages.EmdrDecouvert);
const EmdrPhasesProtocol = lazy(pages.EmdrPhasesProtocol);
const EmdrMethode = lazy(pages.EmdrMethode);
const EmdrTrauma = lazy(pages.EmdrTrauma);
const Dico = lazy(pages.Dico);
const MentionsLegales = lazy(pages.MentionsLegales);

// Liste des pages du site (sert au prérendu et au plan du site).
export const routes = ["/", "/methode", "/huitphases", "/emdrefficace", "/emdrdecouvert", "/traumatisme",
    "/bougerlesyeux", "/indication-clinique", "/faq", "/dico", "/contact", "/mentions-legales"];

// Une fois la page affichée, le navigateur précharge les autres pages en tâche de fond :
// la navigation reste instantanée sans alourdir le premier chargement.
if (typeof window !== "undefined") {
    const prefetch = () => Object.values(pages).forEach((load) => load());
    window.addEventListener("load", () =>
        ("requestIdleCallback" in window ? window.requestIdleCallback(prefetch) : setTimeout(prefetch, 2000))
    );
}

function App() {
    return (
        <>
            <Seo/>
            <div className="menu fixed w-full top-0">
                <TopNavBanner/>
                <Navbar/>
            </div>
            <div className="mx-auto">
                <Suspense fallback={<div className="min-h-screen"/>}>
                <Routes>
                    <Route exact path="/" element={<Accueil/>}/>
                    <Route exact path="/bougerlesyeux" element={<BougerLesYeux/>}/>
                    <Route exact path="/emdrefficace" element={<EmdrEfficace/>}/>
                    <Route exact path="/emdrdecouvert" element={<EmdrDecouvert/>}/>
                    <Route exact path="/huitphases" element={<EmdrPhasesProtocol/>}/>
                    <Route exact path="/methode" element={<EmdrMethode/>}/>
                    <Route exact path="/traumatisme" element={<EmdrTrauma/>}/>
                    <Route exact path="/indication-clinique" element={<EmdrClinique/>}/>
                    <Route exact path="/faq" element={<Faq/>}/>
                    <Route exact path="/dico" element={<Dico/>}/>
                    <Route exact path="/contact" element={<Contact/>}/>
                    <Route exact path="/mentions-legales" element={<MentionsLegales/>}/>
                    <Route path="*" element={<PageIntrouvable/>}/>
                </Routes>
                </Suspense>
            </div>
            <BlocRdv/>
            <Footer/>
            <Bandeau/>
        </>
    );
}

export default App;
