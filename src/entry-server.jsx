import React from "react";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { Writable } from "node:stream";
import App, { routes } from "./App";

export { routes };
export { pages as seoPages, page404, SITE } from "./seo";

// Rendu d'une page en HTML au moment du build (utilisé par scripts/prerender.mjs).
// On attend que toutes les pages chargées à la demande soient prêtes (onAllReady).
export function render(url) {
    return new Promise((resolve, reject) => {
        let html = "";
        const sortie = new Writable({
            write(morceau, _enc, suite) { html += morceau.toString(); suite(); },
        });
        sortie.on("finish", () => resolve(html));
        const { pipe } = renderToPipeableStream(
            <StaticRouter location={url}><App/></StaticRouter>,
            {
                onAllReady() { pipe(sortie); },
                onShellError: reject,
                onError(err) { reject(err); },
            }
        );
    });
}
