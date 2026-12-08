const email = "s01512549@gmail.com";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p className="footer-signature">
        Suowei Wu
        <span>Product &amp; Experience Designer · Seattle</span>
      </p>
      <div>
        <a href={`mailto:${email}`}>{email}</a>
        <a href="https://www.linkedin.com/in/suowei-wu-02771b342" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="/Suowei-Wu-Resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
      </div>
    </footer>
  );
}
