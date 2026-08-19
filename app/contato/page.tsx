import type { Metadata } from "next";
import ContactForm from "../components/ContactForm";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { copy, site } from "../site";

export const metadata: Metadata = {
  title: "Contato",
  description: copy.contato.subtitle,
  alternates: { canonical: "/contato" },
  openGraph: {
    type: "website",
    url: "/contato",
    title: "Contato",
  },
};

const mapEmbed =
  "https://maps.google.com/maps?q=Centro%20Empresarial%20Am%C3%A9rica%2C%20Rua%20Padre%20Duarte%2C%20151%2C%20Araraquara%20-%20SP&z=16&output=embed";

export default function ContatoPage() {
  return (
    <>
      <section className="nh-page-head">
        <div className="nh-wrap">
          <div className="nh-eyebrow nh-mb-22" data-reveal>
            {copy.contato.eyebrow}
          </div>
          <h1 className="nh-h1 nh-h1--page" data-reveal>
            Envie sua mensagem
          </h1>
          <p className="nh-body nh-body--lg nh-page-lead" data-reveal>
            {copy.contato.subtitle}
          </p>
        </div>
      </section>

      <section className="nh-section nh-section--flush">
        <div className="nh-wrap nh-contact">
          <ContactForm
            title="Envie sua mensagem"
            submitLabel="Enviar"
            intro="Preencha os campos abaixo e a mensagem abre direto no meu Whatsapp."
          />

          <div>
            <div className="nh-contact-list">
              <div className="nh-contact-item" data-reveal>
                <div>
                  <div className="nh-contact-label">Endereço</div>
                  <div className="nh-contact-value">
                    {site.address[0]}
                    <br />
                    {site.address[1]}
                  </div>
                </div>
              </div>
              <div className="nh-contact-item" data-reveal>
                <div>
                  <div className="nh-contact-label">Whatsapp</div>
                  <div className="nh-contact-value">
                    <a
                      href={site.whatsappContato.href}
                      target="_blank"
                      rel="noopener"
                    >
                      {site.whatsappContato.label}
                    </a>
                  </div>
                  <div className="nh-contact-label nh-mt-14">Telefone</div>
                  <div className="nh-contact-value">
                    <a href={site.telefone.href}>{site.telefone.label}</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="nh-map-embed" data-reveal>
              <iframe
                src={mapEmbed}
                title="Mapa até a clínica do Dr. Nader Hemine"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="nh-contact-actions nh-mt-26" data-reveal>
              <a
                className="nh-cta nh-cta--gold nh-whatsapp"
                href={site.whatsapp}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon />
                {copy.chamada.cta}
              </a>
              <a
                className="nh-cta nh-cta--outline nh-whatsapp"
                href={site.maps}
                target="_blank"
                rel="noopener"
              >
                Chegar
              </a>
            </div>

            <div className="nh-social-row nh-mt-26" data-reveal>
              <a href={site.facebook} target="_blank" rel="noopener">
                Facebook
              </a>
              <a href={site.instagram} target="_blank" rel="noopener">
                {site.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
