// Projects, contact links and the portfolio address live here.
const GH = "https://github.com/deivit24";

export const PROJECTS = [
  {
    name: "simple-ai-chat",
    summary: "A chat app for any LLM, with streamed replies and answers that cite your own documents.",
    stack: "FastAPI, React, pgvector, LiteLLM, Celery",
    links: [
      { label: "Open the app", href: "https://chat.nendev.com" },
      { label: "View code", href: `${GH}/simple-ai-chat` },
    ],
  },
  {
    name: "python-steam-api",
    summary: "A Python package for the Steam Web API. Install it with pip install python-steam-api.",
    stack: "Python, PyPI",
    links: [{ label: "View code", href: `${GH}/python-steam-api` }],
  },
  {
    name: "github-grader",
    summary: "Scores a GitHub profile against a hiring rubric, with evidence for every point awarded.",
    stack: "Python, GitHub GraphQL API, LiteLLM",
    links: [{ label: "View code", href: `${GH}/github-grader` }],
  },
  {
    name: "FastAPI AI chat template",
    placeholder: true,
    summary: "A cookiecutter template for starting your own AI chat app. A fuller write-up is on the way.",
    stack: "Cookiecutter, FastAPI, React",
    links: [{ label: "Use the template", href: `${GH}/cookiecutter-fastapi-fullstack-ai-chat` }],
  },
];

export const CONTACT = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/david-a-salazar-aa6a2750/" },
  { label: "GitHub", href: GH },
];

// Resume, linked from the name in the intro.
export const PORTFOLIO_URL = "https://deivitsalazar.com";
