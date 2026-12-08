/** Hand-drawn orbit decorations for the hero: a line planet, registration marks, my starting question, a paper plane. */
const decor = {
  "planet": "<svg viewBox=\"0 0 160 96\"><g fill=\"none\" stroke=\"#192a42\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"80\" cy=\"52\" r=\"30\" fill=\"#fbfaf6\"/><path d=\"M58 40c14 6 30 6 46-2M54 58c18 6 36 6 52-2\" stroke-dasharray=\"2 3\"/><path d=\"M30 66c-14 8 2 14 50 4s76-30 52-30\"/></g><text x=\"118\" y=\"18\" text-anchor=\"start\" font-family=\"Fraunces Display, Georgia, serif\" font-style=\"italic\" font-size=\"11\" fill=\"#d64a2b\" transform=\"rotate(0 118 18)\">my orbit</text><path d=\"M116 22c-6 6-10 10-14 14\" stroke=\"#d64a2b\" stroke-width=\"1\"/></svg>",
  "reg": "<svg viewBox=\"0 0 26 26\"><g fill=\"none\" stroke=\"#192a42\" stroke-width=\"1.1\"><circle cx=\"13\" cy=\"13\" r=\"7\"/><path d=\"M13 0v26M0 13h26\"/></g></svg>",
  "regRed": "<svg viewBox=\"0 0 26 26\"><g fill=\"none\" stroke=\"#d64a2b\" stroke-width=\"1.1\"><circle cx=\"13\" cy=\"13\" r=\"7\"/><path d=\"M13 0v26M0 13h26\"/></g></svg>",
  "question": "<svg viewBox=\"0 0 220 70\"><text x=\"4\" y=\"12\" text-anchor=\"start\" font-family=\"Inter Project, Arial, sans-serif\" font-size=\"7\" font-weight=\"600\" fill=\"#6b7787\" letter-spacing=\"1.1\">MY STARTING QUESTION</text><text x=\"4\" y=\"40\" font-family=\"Fraunces Display, Georgia, serif\" font-style=\"italic\" font-size=\"22\" fill=\"#d64a2b\">Could this be easier?</text><path d=\"M4 50c50 6 120 2 196-6\" fill=\"none\" stroke=\"#d64a2b\" stroke-width=\"1.3\"/><path d=\"M10 56c40 4 90 2 130-2\" fill=\"none\" stroke=\"#d64a2b\" stroke-width=\"1\" opacity=\".6\"/></svg>",
  "plane": "<svg viewBox=\"0 0 120 50\"><path d=\"M4 44c30-6 50-30 84-22\" fill=\"none\" stroke=\"#192a42\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><path d=\"M88 22l26-12-10 26-6-9z\" fill=\"#fff\" stroke=\"#192a42\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M98 27l16-17\" stroke=\"#192a42\" stroke-width=\"1\"/></svg>"
};

export function SketchDecor() {
  return (
    <>
      <span className="sketch-decor sketch-reg sketch-reg-a" dangerouslySetInnerHTML={{ __html: decor.reg }} />
      <span className="sketch-decor sketch-reg sketch-reg-b" dangerouslySetInnerHTML={{ __html: decor.regRed }} />
      <span className="sketch-decor sketch-question" dangerouslySetInnerHTML={{ __html: decor.question }} />
      <span className="sketch-decor sketch-plane" dangerouslySetInnerHTML={{ __html: decor.plane }} />
    </>
  );
}
