import type { Metadata } from "next";
import PostCard from "../components/PostCard";
import { copy, posts } from "../site";

export const metadata: Metadata = {
  title: "Casos clínicos",
  description:
    "Casos atendidos na clínica, documentados etapa por etapa sob microscópio operatório.",
  alternates: { canonical: "/casos-clinicos" },
  openGraph: {
    type: "website",
    url: "/casos-clinicos",
    title: "Casos clínicos",
  },
};

export default function CasosClinicosPage() {
  const casos = posts.filter((post) => post.kind === "caso");
  const imageCount = casos.reduce((total, p) => total + p.images.length, 0);

  return (
    <>
      <section className="nh-page-head">
        <div className="nh-wrap">
          <div className="nh-eyebrow nh-mb-22" data-reveal>
            {copy.casos.eyebrow}
          </div>
          <h1 className="nh-h1 nh-h1--page" data-reveal>
            {copy.casos.title}
          </h1>
          <p className="nh-body nh-body--lg nh-page-lead" data-reveal>
            {casos.length} casos documentados etapa por etapa sob microscópio
            operatório — {imageCount} imagens no total.
          </p>
        </div>
      </section>

      <section className="nh-section nh-section--flush">
        <div className="nh-wrap">
          <div className="nh-posts">
            {casos.map((post) => (
              <PostCard key={post.slug} post={post} theme="light" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
