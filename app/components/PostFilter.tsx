"use client";

import { useState } from "react";
import PostCard from "./PostCard";
import { postCategories, posts } from "../site";

export default function PostFilter() {
  const [filter, setFilter] = useState("Todos");
  const visible =
    filter === "Todos" ? posts : posts.filter((p) => p.category === filter);

  return (
    <>
      <div className="nh-chips nh-chips--light" data-reveal>
        {postCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            className="nh-chip"
            aria-pressed={cat === filter}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="nh-posts">
        {visible.map((post) => (
          <PostCard key={post.slug} post={post} theme="light" />
        ))}
      </div>
    </>
  );
}
