import type { Metadata } from "next";
import ContactForm from "../components/ContactForm";
import { copy, testimonials } from "../site";

export const metadata: Metadata = {
  title: "Avaliações",
  description: "Feedback de pacientes que passaram pela clínica.",
  alternates: { canonical: "/avaliacoes" },
  openGraph: {
    type: "website",
    url: "/avaliacoes",
    title: "Avaliações",
  },
};

export default function AvaliacoesPage() {
  return (
    <>
      <section className="nh-page-head">
        <div className="nh-wrap">
          <div className="nh-eyebrow nh-mb-22" data-reveal>
            {copy.avaliacoes.eyebrow}
          </div>
          <h1 className="nh-h1 nh-h1--page" data-reveal>
            {copy.avaliacoes.title}
          </h1>
          <p className="nh-body nh-body--lg nh-page-lead" data-reveal>
            {testimonials.length} comentários de pacientes, publicados
            originalmente no Google.
          </p>
        </div>
      </section>

      <section className="nh-section nh-section--flush">
        <div className="nh-wrap">
          <div className="nh-grid-cards">
            {testimonials.map((item, i) => (
              <figure
                key={`${item.author}-${i}`}
                className="nh-card nh-testimonial"
                data-reveal
              >
                <div className="nh-stars" aria-label="5 de 5 estrelas">
                  ★★★★★
                </div>
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  <strong>{item.author}</strong> · Avaliação no Google
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="nh-section nh-white">
        <div className="nh-wrap nh-measure-680">
          <ContactForm
            title="Deixe seu feedback"
            messageLabel="Seu comentário"
            submitLabel="Enviar"
            intro="Foi atendido na clínica? Conte como foi a sua experiência."
          />
        </div>
      </section>
    </>
  );
}
