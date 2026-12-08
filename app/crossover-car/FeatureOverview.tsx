const features = [
  { label: "AutoMatch", href: "#match", purpose: "Clarify everyday needs" },
  { label: "AutoCheck", href: "#check", purpose: "Assess one vehicle" },
  { label: "Comparison", href: "#compare", purpose: "Weigh the trade-offs" },
] as const;

export function FeatureOverview() {
  return (
    <nav className="car-feature-overview" aria-label="Explore the three tools">
      <ul>
        {features.map((feature) => (
          <li key={feature.label}>
            <a href={feature.href}>
              <span className="car-feature-name">{feature.label}<span aria-hidden="true">↗</span></span>
              <span className="car-feature-purpose">{feature.purpose}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
