// Hunter script (Yoshiro Togashi, Hunter x Hunter) as SVG paths.
// Glyph data copied from https://github.com/hiraharu2001/hunter-moji
//
// MIT License
//
// Copyright (c) 2026 hiraharu2001
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.
import van from "vanjs-core";

const { span } = van.tags;
const { svg, path, circle } = van.tagsNS("http://www.w3.org/2000/svg");

// Each glyph is drawn in a 100 x 100 box: stroked paths plus filled dots.
const GLYPHS = {
  "て": { paths: ["M19 16 L71 16", "M16 30 L74 30 L45 82 Z"], dots: [] },
  "ん": { paths: ["M14 82 L76 15"], dots: [[30, 33, 15]] },
  "せ": { paths: ["M46 14 L14 48 L76 48 L44 82", "M46 14 L44 82"], dots: [] },
  "つ": { paths: ["M18 14 L18 56 A27 27 0 0 0 72 56 L72 14", "M36 14 L36 46", "M54 14 L54 46"], dots: [] },
  "れ": { paths: ["M14 16 L76 16 L45 45 Z", "M45 45 L45 82", "M45 82 L72 48"], dots: [] },
  "は": { paths: ["M16 16 L74 16", "M45 16 L45 80", "M16 80 L74 80"], dots: [] },
  "゛": { paths: [], dots: [[89, 85, 7]] },
};

// Voiced kana (ぜ) are the plain glyph with the dakuten mark drawn over it.
const VOICED = { ぜ: "せ" };

const Glyph = (kana) => {
  const layers = VOICED[kana] ? [GLYPHS[VOICED[kana]], GLYPHS["゛"]] : [GLYPHS[kana]];
  return svg(
    { viewBox: "0 0 100 100" },
    layers.map(({ paths, dots }) => [
      paths.map((d) => path({ d })),
      dots.map(([cx, cy, r]) => circle({ cx, cy, r })),
    ])
  );
};

export const HunterText = (kana, label) =>
  span({ class: "hunter", title: label, "aria-hidden": "true" }, [...kana].map(Glyph));
