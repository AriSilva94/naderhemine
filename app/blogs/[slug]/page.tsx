import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostCard, { postMeta } from "../../components/PostCard";
import { getPost, posts, site } from "../../site";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
  props: PageProps<"/blogs/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blogs/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blogs/${post.slug}`,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
    },
  };
}

export default async function PostPage(props: PageProps<"/blogs/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section className="nh-page-head">
        <div className="nh-wrap nh-post-head">
          <nav className="nh-breadcrumb" aria-label="Você está em">
            <Link href="/">Início</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blogs">Blog</Link>
            <span aria-hidden="true">/</span>
            <span>{post.category}</span>
          </nav>
          <div className="nh-eyebrow nh-mt-26" data-reveal>
            {post.category}
          </div>
          <h1 className="nh-h1 nh-h1--page" data-reveal>
            {post.title}
          </h1>
          <p className="nh-post-meta" data-reveal>
            {postMeta(post)}
            {post.kind === "caso" && " · registro completo do caso"}
          </p>
          <p className="nh-body nh-body--lg nh-page-lead" data-reveal>
            {post.excerpt}
          </p>
        </div>
      </section>

      <section className="nh-section nh-section--flush">
        <div className="nh-wrap nh-article">
          {post.body?.map((block) => (
            <div key={block.heading ?? block.paragraphs[0]} data-reveal>
              {block.heading && (
                <h2 className="nh-article-h2">{block.heading}</h2>
              )}
              {block.paragraphs.map((text) => (
                <p key={text} className="nh-article-p">
                  {text}
                </p>
              ))}
            </div>
          ))}

          <div className="nh-steps-gallery">
            {post.images.map((src, i) => (
              <figure key={src} className="nh-step-figure" data-reveal>
                <Image
                  src={src}
                  alt={`${post.title} — imagem ${i + 1} de ${post.images.length}`}
                  width={1000}
                  height={1000}
                  sizes="(max-width: 900px) 100vw, 720px"
                  priority={i === 0}
                />
                {post.images.length > 1 && (
                  <figcaption>
                    Etapa {i + 1} de {post.images.length}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>

          <div className="nh-post-cta" data-reveal>
            <div>
              <div className="nh-post-cta-title">
                Tem um caso parecido com este?
              </div>
              <p>
                Converse diretamente com o Dr. Nader sobre o seu dente e receba
                uma avaliação.
              </p>
            </div>
            <a
              className="nh-cta nh-cta--gold"
              href={site.whatsapp}
              target="_blank"
              rel="noopener"
            >
              Agendar pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="nh-dark nh-section">
        <div className="nh-wrap">
          <div
            className="nh-eyebrow nh-eyebrow--light nh-mb-22"
            data-reveal
          >
            Continue lendo
          </div>
          <h2 className="nh-h2 nh-h2--light" data-reveal>
            Outros casos publicados
          </h2>
          <div className="nh-posts">
            {related.map((item) => (
              <PostCard key={item.slug} post={item} />
            ))}
          </div>
          <div className="nh-posts-footer" data-reveal>
            <Link className="nh-cta nh-cta--gold nh-posts-cta" href="/blogs">
              Ver todos os casos
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
