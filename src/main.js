import "./style.css";
import van from "vanjs-core";
import { Nav, Hero, Projects, Connect, Footer } from "./components/sections.js";
import { Process } from "./components/process.js";

const { main } = van.tags;

van.add(
  document.querySelector("#app"),
  Nav(),
  main(Hero(), Process(), Projects(), Connect()),
  Footer()
);
