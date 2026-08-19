import type { Metadata } from "next";
import ContactForm from "../components/ContactForm";
import PostCard from "../components/PostCard";
import { posts, site } from "../site";

export const metadata: Metadata = {
  title: "Dentistas",
  description:
    "Conteúdo e parceria clínica para dentistas que encaminham pacientes para endodontia.",
  alternates: { canonical: "/dentistas" },
  openGraph: {
    type: "website",
    url: "/dentistas",
    title: "Dentistas",
  },
};

export default function DentistasPage() {
  const artigos = posts.filter((post) => post.kind === "artigo");

  return (
    <>
      <section className="nh-page-head">
        <div className="nh-wrap">
          <div className="nh-eyebrow nh-mb-22" data-reveal>
            Dentistas
          </div>
          <h1 className="nh-h1 nh-h1--page" data-reveal>
            Parceria com quem <em>encaminha</em>
          </h1>
          <p className="nh-body nh-body--lg nh-page-lead" data-reveal>
            Cada caso é documentado etapa por etapa sob microscópio operatório e
            devolvido ao dentista que encaminhou.
          </p>
        </div>
      </section>

      <section className="nh-section nh-section--flush">
        <div className="nh-wrap nh-split nh-split--endo">
          <div className="nh-video-frame" data-reveal>
            <video
              src="/assets/video/parceiros.mp4"
              poster="/assets/dr-microscope.jpg"
              controls
              playsInline
              preload="metadata"
            />
          </div>

          <ContactForm
            title="Cadastre-se e receba as novidades por e-mail"
            messageLabel="Mensagem"
            submitLabel="Enviar"
          />
        </div>
      </section>

      {artigos.length > 0 && (
        <section className="nh-section nh-white">
          <div className="nh-wrap">
            <div className="nh-eyebrow nh-mb-22" data-reveal>
              Cuidados
            </div>
            <h2 className="nh-h2" data-reveal>
              Conteúdo para o dia a dia clínico
            </h2>
            <div className="nh-posts">
              {artigos.map((post) => (
                <PostCard key={post.slug} post={post} theme="light" />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="nh-section nh-section--flush">
        <div className="nh-wrap">
          <div className="nh-social-row" data-reveal>
            <a href={site.facebook} target="_blank" rel="noopener">
              Facebook
            </a>
            <a href={site.instagram} target="_blank" rel="noopener">
              {site.instagramHandle}
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener">
              Whatsapp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
