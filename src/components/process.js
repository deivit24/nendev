import van from "vanjs-core";
import { HunterText } from "../hunter-script.js";

const { section, div, h2, button, span, ul, li, p, strong } = van.tags;

// The script above each step spells the four basics of Nen: Ten, Zetsu, Ren, Hatsu.
const STEPS = [
  { name: "Think", kana: "てん", nen: "Ten", words: ["Study", "Plan", "Strategize"], text: "Get the problem straight before writing any code.", ai: "I use it to research the problem and pressure-test a plan." },
  { name: "Design", kana: "ぜつ", nen: "Zetsu", words: ["Imagine", "Create", "Experience"], text: "Cut the noise and shape what people will actually use.", ai: "I use it to prototype quickly, so ideas get tried before they get built." },
  { name: "Engineer", kana: "れん", nen: "Ren", words: ["Slice", "Code", "Integrate"], text: "Build it in small pieces that fit together cleanly.", ai: "I pair with coding agents, and I review what they write." },
  { name: "Execute", kana: "はつ", nen: "Hatsu", words: ["Launch", "Monitor", "Celebrate"], text: "Ship it, watch how it behaves, then enjoy the win.", ai: "I track quality, cost and latency for the AI features I ship." },
];

export const Process = () => {
  const selected = van.state(0);

  return section(
    { id: "process" },
    h2("How I work"),
    p({ class: "lead" }, "AI is part of every step. The judgment stays mine."),
    div(
      { class: "steps" },
      STEPS.map((step, i) =>
        button(
          {
            type: "button",
            "aria-pressed": () => String(selected.val === i),
            onclick: () => (selected.val = i),
          },
          HunterText(step.kana, step.nen),
          step.name
        )
      )
    ),
    div({ "aria-live": "polite" }, () => {
      const step = STEPS[selected.val];
      return div(
        { class: "step-detail" },
        ul(step.words.map((word) => li(word))),
        p(step.text),
        p({ class: "with-ai" }, strong("With AI: "), step.ai)
      );
    })
  );
};
