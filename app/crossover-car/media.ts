export type CarAsset = {
  filename: string;
  title: string;
  ratio: string;
  duration?: string;
  brief: string;
  // Set only after inspecting the final exported asset. Null avoids broken requests.
  src: string | null;
  poster?: string;
};

export const carMedia = {
  hero: { filename: "crossover-hero-walkthrough.mp4", title: "The connected decision journey", ratio: "16 / 9", duration: "20–30 seconds", brief: "AutoMatch → AutoCheck → Comparison", src: null },
  match: { filename: "automatch-flow-source-quality.mp4", title: "From everyday needs to vehicle recommendations", ratio: "143 / 90", duration: "18 seconds", brief: "Real-life need → targeted questions → explained recommendations", src: "/crossover-car/automatch-flow-source-quality.mp4", poster: "/crossover-car/automatch-flow-source-poster.png" },
  recommendations: { filename: "automatch-recommendations.png", title: "Three-vehicle recommendation state", ratio: "16 / 9", brief: "Final High-Fi · three recommendations with their explanations", src: null },
  check: { filename: "autocheck-analysis.mp4", title: "The judgment, at a glance", ratio: "16 / 9", duration: "12–15 seconds", brief: "Overall score · risk level · one-sentence interpretation", src: null },
  results: { filename: "autocheck-results.png", title: "The complete AutoCheck result", ratio: "4 / 3", brief: "Final High-Fi · judgment, evidence, critical risks, and next actions", src: null },
  score: { filename: "autocheck-score-detail.png", title: "Score breakdown & supporting evidence", ratio: "4 / 3", brief: "Readable detail crop from the final AutoCheck result", src: null },
  risks: { filename: "autocheck-risk-actions.png", title: "Critical risks & recommended actions", ratio: "4 / 3", brief: "Readable detail crop from the final AutoCheck result", src: null },
  compare: { filename: "comparison-flow.mp4", title: "Compare the trade-offs", ratio: "16 / 9", duration: "8–12 seconds", brief: "Select two saved vehicles → compare → adjust priorities → review the summary", src: null },
  comparison: { filename: "comparison-results.png", title: "The final comparison workspace", ratio: "16 / 9", brief: "Final High-Fi · two vehicles and their practical trade-offs", src: null },
  tradeoff: { filename: "comparison-tradeoff-summary.png", title: "The trade-off summary", ratio: "2 / 1", brief: "Readable detail crop · use only the actual final prototype data", src: null },
} satisfies Record<string, CarAsset>;
export type CarAssetKey = keyof typeof carMedia;
