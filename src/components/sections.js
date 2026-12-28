import van from "vanjs-core";
import { PROJECTS, CONTACT, PORTFOLIO_URL } from "../projects.js";

const { nav, header, section, footer, div, h1, h2, h3, p, a, img, ul, li, article } = van.tags;

// Links that leave the site open in a new tab. In-page links stay put.
const NEW_TAB = { target: "_blank", rel: "noopener" };

export const Nav = () =>
  nav(
    a({ class: "brand", href: "#" }, img({ src: "/favicon.svg", alt: "", width: 30, height: 30 }), "nendev"),
    div(a({ href: "#process" }, "How I work"), a({ href: "#projects" }, "Projects"), a({ href: "#connect" }, "Connect"))
  );

export const Hero = () =>
  header(
    { class: "hero" },
    h1("AI-forward software, built end to end."),
    p("I'm ", a({ class: "name", href: PORTFOLIO_URL, ...NEW_TAB }, "David Salazar"), ", Senior Python Generative AI Engineer."),
    div(
      { class: "actions" },
      a({ class: "button", href: "#projects" }, "See my projects"),
      a({ class: "button ghost", href: "#connect" }, "Let's connect")
    )
  );

export const Projects = () =>
  section(
    { id: "projects" },
    h2("Projects"),
    div(
      { class: "projects" },
      PROJECTS.map((project) =>
        article(
          { class: project.placeholder ? "placeholder" : "" },
          h3(project.name),
          p(project.summary),
          p({ class: "stack" }, project.stack),
          div({ class: "links" }, project.links.map((link) => a({ href: link.href, ...NEW_TAB }, link.label)))
        )
      )
    )
  );

export const Connect = () =>
  section(
    { id: "connect", class: "connect" },
    h2("Let's connect"),
    p("Have a project in mind, or want to talk about AI? Send me a message."),
    div(
      { class: "actions" },
      CONTACT.map((link, i) => a({ class: i ? "button ghost" : "button", href: link.href, ...NEW_TAB }, link.label))
    )
  );

export const Footer = () => footer(p("nendev"));
