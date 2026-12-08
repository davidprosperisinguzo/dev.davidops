import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import Page from "./Page.jsx";

const rootElement = document.getElementById("root");
const page = <Page name={document.body.dataset.page} />;

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, page);
} else {
  createRoot(rootElement).render(page);
}
