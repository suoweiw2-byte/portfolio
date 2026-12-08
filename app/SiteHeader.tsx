import Link from "next/link";
import "./logo.css";

type SiteHeaderProps = {
  active?: "work" | "about" | "contact" | "resume" | "linkedin";
};

const navItems = [
  { label: "Work", href: "/#work", key: "work", newTab: false },
  { label: "About", href: "/#about", key: "about", newTab: false },
  { label: "Resume", href: "/Suowei-Wu-Resume.pdf", key: "resume", newTab: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/suowei-wu-02771b342",
    key: "linkedin",
    newTab: true,
  },
] as const;

export function SiteHeader({ active }: SiteHeaderProps) {
  return (
    <header className="header">
      <Link className="identity" href="/" aria-label="Back to home">
        <span className="wordmark">
          Suowei <em>Wu</em>
          <span className="wordmark-line" aria-hidden="true" />
        </span>
      </Link>

      <nav aria-label="Main navigation">
        {navItems.map((item) => item.newTab ? (
          <a
            href={item.href}
            key={item.key}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.label}
          </a>
        ) : (
          <Link
            className={active === item.key ? "active" : undefined}
            aria-current={active === item.key ? "page" : undefined}
            href={item.href}
            key={item.key}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
