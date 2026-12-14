import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './fonts';
import './index.css';
import App from './App';

const conteneur = document.getElementById('root');
const app = (
    <React.StrictMode>
        <BrowserRouter>
            <App/>
        </BrowserRouter>
    </React.StrictMode>
);

// Le HTML de chaque page est généré au build (scripts/prerender.mjs) : React s'y raccroche
// sans tout redessiner. Dans l'éditeur Tina (page affichée dans une iframe), on repart de zéro.
const dansEditeur = window.parent !== window;
if (conteneur.hasChildNodes() && !dansEditeur) {
    ReactDOM.hydrateRoot(conteneur, app);
} else {
    conteneur.replaceChildren();
    ReactDOM.createRoot(conteneur).render(app);
}
