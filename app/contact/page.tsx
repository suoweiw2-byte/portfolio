import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import Image from "next/image";

export default function ContactPage() {
  return (
    <main className="page-shell">
      <div className="site">
        <SiteHeader active="contact" />

        <section className="detail-page contact-page editorial-detail">
          <p className="section-kicker">Contact</p>
          <h1>Want to talk about a project or collaboration?</h1>
          <a href="mailto:s01512549@gmail.com">s01512549@gmail.com <span>↗</span></a>
          <p>Preferred contact: Gmail. My resume also lists my university email, <a href="mailto:suoweiw2@uw.edu">suoweiw2@uw.edu</a>.</p>
          <Image className="contact-rocket" src="/rocket-interactive.png" alt="" width={190} height={260} unoptimized />
        </section>
        <SiteFooter />
      </div>
    </main>
  );
}
