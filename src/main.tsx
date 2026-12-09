import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import { AppLanguageProvider } from "./lib/app-language";
import "./styles/index.css";

const rootElement = document.getElementById("root");
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <AppLanguageProvider>
        <App />
      </AppLanguageProvider>
    </React.StrictMode>,
  );
}
