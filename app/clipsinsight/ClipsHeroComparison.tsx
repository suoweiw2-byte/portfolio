const screens = [
  {
    label: "Before",
    src: "/clipsinsight/engagement-analyzer-before.png",
    width: 1763,
    height: 916,
    alt: "Early ClipsInsight analyzer with repeated video cards and metrics presented at similar visual weight.",
  },
  {
    label: "After · Bulk Analysis",
    overview: "/clipsinsight/dataset-overview-crisp.png",
    src: "/clipsinsight/performance-context-02-crisp.png",
    width: 4851,
    height: 1473,
    alt: "Redesigned multi-video results with ER-ranked rows and an expanded result compared with the same batch average.",
  },
];

export function ClipsHeroComparison() {
  return (
    <div className="clips-hero-comparison" role="group" aria-label="Before and after: multi-video analysis">
      {screens.map((screen) => (
        <div className="clips-hero-device" key={screen.label}>
          <p className="clips-hero-device-label">{screen.label}</p>
          <a className="clips-macbook" href={screen.src} target="_blank" rel="noopener noreferrer" aria-label={`View ${screen.label} at full resolution`}>
            <div className="clips-macbook-screen">
              <span className="clips-macbook-camera" aria-hidden="true" />
              <div className="clips-macbook-window">
                <div className="clips-macbook-browserbar" aria-hidden="true"><i /><i /><i /><span /></div>
                {screen.overview && <img src={screen.overview} width={4866} height={951} fetchPriority="high" alt="Bulk overview of the same collection: 9.51% mean ER, MrBeast at 73.47%, and four of twenty videos above the mean." />}
                {/* eslint-disable-next-line @next/next/no-img-element -- Display the original UI evidence inside the device. */}
                <img src={screen.src} width={screen.width} height={screen.height} fetchPriority="high" alt={screen.alt} />
              </div>
            </div>
          </a>
        </div>
      ))}
    </div>
  );
}
