import { createElement } from "react";
import Page from "./Page.jsx";

export function renderPage(name) {
  return createElement(Page, { name });
}
