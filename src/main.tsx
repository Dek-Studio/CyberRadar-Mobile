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
        breaks: false
    }
);

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);
