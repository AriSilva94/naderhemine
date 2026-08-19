import { ImageResponse } from "next/og";
import {
  OgFrame,
  ogContentType,
  ogFonts,
  ogSize,
  publicImage,
} from "../../lib/og";
import { getPost, posts } from "../../site";

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

/** Uma imagem por post, com alt descrevendo o caso. */
export async function generateImageMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPost(params.slug);
  return [
    {
      id: "card",
      alt: post
        ? [post.title, post.category, "Dr. Nader Hemine"]
            .filter((part, i, all) => all.indexOf(part) === i)
            .join(" · ")
        : "Dr. Nader Hemine · Endodontia de alto padrão",
      size: ogSize,
      contentType: ogContentType,
    },
  ];
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  const logo = await publicImage("assets/logo.png");

  if (!post) {
    const seal = await publicImage("assets/seal.png");
    return new ImageResponse(
      (
        <OgFrame
          eyebrow="Blog"
          title="Endodontia de alto padrão"
          subtitle="Casos documentados etapa por etapa sob microscópio operatório."
          theme="dark"
          logo={logo}
          seal={seal}
        />
      ),
      { ...ogSize, fonts: [...ogFonts] },
    );
  }

  const photo = await publicImage(post.images[0].replace(/^\//, ""));
  const count = post.images.length;

  return new ImageResponse(
    (
      <OgFrame
        eyebrow={post.category}
        title={post.title}
        subtitle={post.excerpt}
        theme="dark"
        logo={logo}
        photo={photo}
        badge={`${count} ${count === 1 ? "imagem" : "imagens"}`}
      />
    ),
    { ...ogSize, fonts: [...ogFonts] },
  );
}
