export function ProjectChapter({ label, title }: { label: string; title: string }) {
  return (
    <header className="project-chapter-heading">
      <p className="project-eyebrow">{label}</p>
      <h2>{title}</h2>
    </header>
  );
}

export function ProjectEvidence({ src, alt, width, height, caption }: {
  src: string; alt: string; width: number; height: number; caption?: string;
}) {
  return (
    <figure className="project-media">
      <a href={src} target="_blank" rel="noreferrer" aria-label={`Open full-size image: ${alt}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Preserve supplied evidence at its natural aspect ratio. */}
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      </a>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
