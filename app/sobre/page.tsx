import type { Metadata } from "next";
import Image from "next/image";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { copy, site } from "../site";

export const metadata: Metadata = {
  title: "Sobre",
  description: copy.sobre.subtitle,
  alternates: { canonical: "/sobre" },
  openGraph: {
    type: "website",
    url: "/sobre",
    title: "Sobre",
  },
};

export default function SobrePage() {
  return (
    <>
      <section className="nh-page-head">
        <div className="nh-wrap">
          <div className="nh-eyebrow nh-mb-22" data-reveal>
            {copy.sobre.eyebrow}
          </div>
          <h1 className="nh-h1 nh-h1--page" data-reveal>
            {copy.sobre.title}
          </h1>
          <p className="nh-body nh-body--lg nh-page-lead" data-reveal>
            {copy.sobre.subtitle}
          </p>
        </div>
      </section>

      <section className="nh-section nh-section--flush">
        <div className="nh-wrap nh-split nh-split--about">
          <div className="nh-hero-portrait" data-reveal>
            <div className="nh-about-frame" />
            <div className="nh-imgzoom nh-about-photo nh-about-photo--wide">
              <Image
                src="/assets/dr-sobre.jpg"
                alt="Dr. Nader Hemine em sua clínica"
                width={1200}
                height={800}
                priority
                sizes="(max-width: 900px) 100vw, 46vw"
              />
            </div>
          </div>

          <div>
            {copy.sobre.paragraphs.map((text) => (
              <p
                key={text}
                className="nh-body nh-body--lg nh-mt-18"
                data-reveal
              >
                {text}
              </p>
            ))}

            <div className="nh-pillar-list nh-mt-36" data-reveal>
              {copy.hero.pillars.map((pillar) => (
                <div key={pillar} className="nh-pillar-item">
                  {pillar}
                </div>
              ))}
            </div>

            <div className="nh-contact-actions nh-mt-36" data-reveal>
              <a
                className="nh-cta nh-cta--gold nh-whatsapp"
                href={site.whatsapp}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon />
                {copy.chamada.cta}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
