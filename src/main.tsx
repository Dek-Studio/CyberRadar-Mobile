import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { marked } from "marked";
import markedAlert from "marked-alert";

marked.use(
    markedAlert(),
    {
        pedantic: false,
        gfm: true,
        breaks: false,
        hooks: {
            postprocess(html) {
                return html
                    // @ts-expect-error -- This just works, don't mind the error
                    .replaceAll("Note", "Informacja")
                    .replaceAll("Tip", "Wskazówka")
                    .replaceAll("Important", "Ważne")
                    .replaceAll("Warning", "Uwaga")
                    .replaceAll("Caution", "Uwaga!");
            }
        },
    }
);

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);
