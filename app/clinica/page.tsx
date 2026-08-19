import type { Metadata } from "next";
import Image from "next/image";
import { copy, gallery, site } from "../site";

export const metadata: Metadata = {
  title: "Clínica",
  description: copy.clinica.subtitle,
  alternates: { canonical: "/clinica" },
  openGraph: {
    type: "website",
    url: "/clinica",
    title: "Clínica",
  },
};

export default function ClinicaPage() {
  return (
    <>
      <section className="nh-page-head">
        <div className="nh-wrap">
          <div className="nh-eyebrow nh-mb-22" data-reveal>
            {copy.clinica.eyebrow}
          </div>
          <h1 className="nh-h1 nh-h1--page" data-reveal>
            {copy.clinica.title}
          </h1>
          <p className="nh-body nh-body--lg nh-page-lead" data-reveal>
            {copy.clinica.subtitle}
          </p>
        </div>
      </section>

      <section className="nh-section nh-section--flush">
        <div className="nh-wrap nh-split nh-split--endo">
          <div className="nh-video-frame" data-reveal>
            <video
              src="/assets/video/clinica.mp4"
              poster="/assets/operatory-wide.jpg"
              controls
              playsInline
              preload="metadata"
            />
          </div>

          <div>
            {copy.clinica.paragraphs.map((text) => (
              <p
                key={text}
                className="nh-body nh-body--lg nh-mt-18"
                data-reveal
              >
                {text}
              </p>
            ))}
            <a
              className="nh-cta nh-cta--outline nh-clinic-cta"
              data-reveal
              href={site.maps}
              target="_blank"
              rel="noopener"
            >
              Chegar
            </a>
          </div>
        </div>

        <div className="nh-wrap nh-gallery-block">
          <div className="nh-gallery">
            {gallery.map((cell) => (
              <figure
                key={cell.src}
                className={`nh-imgzoom ${cell.cls}`}
                data-reveal
              >
                <Image src={cell.src} alt={cell.alt} fill sizes={cell.sizes} />
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
