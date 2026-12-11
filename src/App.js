import {BrowserRouter, Route, Routes} from 'react-router-dom';
import TopNavBanner from "./components/TopNavBanner";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import React, {lazy, Suspense} from "react";
import Footer from "./components/Footer";
import BlocRdv from "./components/BlocRdv";

// Pages chargées à la demande (l'accueil reste dans le bundle principal).
// webpackPrefetch : le navigateur les précharge en tâche de fond, la navigation reste instantanée.
const Contact = lazy(() => import(/* webpackPrefetch: true */ "./pages/Contact"));
const Faq = lazy(() => import(/* webpackPrefetch: true */ "./pages/Faq"));
const EmdrClinique = lazy(() => import(/* webpackPrefetch: true */ "./pages/EmdrClinique"));
const BougerLesYeux = lazy(() => import(/* webpackPrefetch: true */ "./pages/BougerLesYeux"));
const EmdrEfficace = lazy(() => import(/* webpackPrefetch: true */ "./pages/EmdrEfficace"));
const EmdrDecouvert = lazy(() => import(/* webpackPrefetch: true */ "./pages/EmdrDecouvert"));
const EmdrPhasesProtocol = lazy(() => import(/* webpackPrefetch: true */ "./pages/EmdrPhasesProtocol"));
const EmdrMethode = lazy(() => import(/* webpackPrefetch: true */ "./pages/EmdrMethode"));
const EmdrTrauma = lazy(() => import(/* webpackPrefetch: true */ "./pages/EmdrTrauma"));
const Dico = lazy(() => import(/* webpackPrefetch: true */ "./pages/Dico"));
const MentionsLegales = lazy(() => import(/* webpackPrefetch: true */ "./pages/MentionsLegales"));

function App() {
    return (
        <BrowserRouter>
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
                    <Route path="*" element={<Accueil />} />
                </Routes>
                </Suspense>
            </div>
            <BlocRdv/>
            <Footer/>
        </BrowserRouter>
    );
}

export default App;
