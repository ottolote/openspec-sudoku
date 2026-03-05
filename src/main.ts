import "./styles.css";
import { createSudokuApp } from "./app";

const root = document.querySelector<HTMLElement>("#app");

if (!root) {
  throw new Error("Missing #app container");
}

createSudokuApp(root);
