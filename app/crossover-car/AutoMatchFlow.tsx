const screenshots = [
  {
    id: "summary",
    width: 760,
    height: 636,
    crop: { x: 92, y: 12, width: 520, height: 624 },
    caption: "Confirm the needs",
    description: "The editable summary separates four everyday occupants from a preference for six seats on occasional trips.",
    alt: "Editable AutoMatch summary: four everyday occupants, assigned parking, a preferred $30K–$40K listing price, unexpected repair concerns, and six-person seating preferred but not required.",
  },
  {
    id: "recommendation",
    width: 801,
    height: 628,
    crop: { x: 28, y: 2, width: 745, height: 624 },
    caption: "Explore a matching candidate",
    description: "The recommendation explains the fit and the larger-vehicle trade-off, with a direct path to AutoCheck.",
    alt: "2023 Kia Telluride SX recommendation explaining seating and budget fit, the larger-vehicle trade-off, and a next step to evaluate the listing with AutoCheck.",
  },
];

export function AutoMatchFlow() {
  return (
    <div className="car-match-pair" aria-label="From confirmed needs to a recommended candidate">
      {screenshots.map(({ id, width, height, crop, caption, description, alt }) => (
        <figure className={`car-match-figure car-match-figure-${id}`} key={id}>
          <figcaption><h3>{caption}</h3><p>{description}</p></figcaption>
          <div className="car-match-stage">
            <div className="car-match-scroll" role="region" aria-label={`${caption} screenshot — scroll horizontally on small screens`} tabIndex={0}>
            <a href={`/crossover-car/flow-${id}.png`} target="_blank" rel="noreferrer" aria-label={`Open ${caption} at full size`} className="car-match-image" style={{ aspectRatio: `${crop.width} / ${crop.height}` }}>
            {/* Preserve the supplied image; crop only the surrounding screenshot margins. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/crossover-car/flow-${id}.png`}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              style={{
                width: `${width / crop.width * 100}%`,
                left: `${-crop.x / crop.width * 100}%`,
                top: `${-crop.y / crop.height * 100}%`,
              }}
            />
            </a>
            </div>
          </div>
          <p className="car-mobile-hint">Swipe across the UI to read details. Tap to open the full image.</p>
        </figure>
      ))}
    </div>
  );
}
