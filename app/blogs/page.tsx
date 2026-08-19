import type { Metadata } from "next";
import PostFilter from "../components/PostFilter";
import { posts } from "../site";

export const metadata: Metadata = {
  title: "Blog e casos clínicos",
  description:
    "Casos clínicos documentados etapa por etapa sob microscópio operatório e conteúdos sobre endodontia, cuidados e tratamento de canal.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    type: "website",
    url: "/blogs",
    title: "Blog e casos clínicos",
  },
};

export default function BlogsPage() {
  const imageCount = posts.reduce((total, p) => total + p.images.length, 0);

  return (
    <>
      <section className="nh-page-head">
        <div className="nh-wrap">
          <div className="nh-eyebrow nh-mb-22" data-reveal>
            Blog &amp; Casos Clínicos
          </div>
          <h1 className="nh-h1 nh-h1--page" data-reveal>
            Casos documentados e <em>conteúdo sobre endodontia</em>
          </h1>
          <p className="nh-body nh-body--lg nh-page-lead" data-reveal>
            Veja alguns casos atendidos na clínica, com o registro completo de
            cada etapa — {imageCount} imagens no total — além de orientações
            práticas sobre cuidados e tratamento.
          </p>
        </div>
      </section>

      <section className="nh-section nh-section--flush">
        <div className="nh-wrap">
          <PostFilter />
        </div>
      </section>
    </>
  );
}
