import Image from "next/image";
import Link from "next/link";
import type { Post } from "../site";

const dateFormat = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" });

export function postMeta(post: Post) {
  if (post.date) return dateFormat.format(new Date(`${post.date}T12:00:00`));
  return `${post.images.length} ${post.images.length === 1 ? "imagem" : "imagens"}`;
}

export default function PostCard({
  post,
  theme = "dark",
}: {
  post: Post;
  theme?: "dark" | "light";
}) {
  return (
    <article className={`nh-card nh-post nh-post--${theme}`} data-reveal>
      <Link href={`/blogs/${post.slug}`} className="nh-post-link">
        <div className="nh-post-media">
          <Image
            src={post.images[0]}
            alt={post.title}
            fill
            sizes="(max-width: 720px) 100vw, 360px"
          />
          <span className="nh-post-cat">{post.category}</span>
          <span className="nh-post-count">{postMeta(post)}</span>
        </div>
        <div className="nh-post-body">
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <span className="nh-post-more">Ver detalhes</span>
        </div>
      </Link>
    </article>
  );
}
