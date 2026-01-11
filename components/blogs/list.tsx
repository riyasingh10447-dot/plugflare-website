"use client";

import { useEffect, useState } from "react";

interface Article {
  id: number;
  title: string;
  body: string;
  slug: string;
  createdAt: string;
  imageUrl?: string;
}

export default function BlogList() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/article`)
      .then((res) => res.json())
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <p className="text-center text-gray-400 mt-32">
        Loading articles...
      </p>
    );
  }

  if (articles.length === 0) {
    return (
      <p className="text-center text-gray-400 mt-32">
        No articles found.
      </p>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold text-center mb-14 text-white">
        Latest Blogs
      </h1>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <div
            key={article.id}
            className="bg-[#0f0f0f] rounded-2xl overflow-hidden
                       border border-[#1f1f1f]
                       hover:border-green-500
                       transition-all duration-300
                       flex flex-col"
          >
            {/* Image */}
            <div className="h-52 bg-[#151515] overflow-hidden">
              <img
                src={article.imageUrl || "/images/blog-placeholder.jpg"}
                alt={article.title}
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-semibold text-white mb-3 leading-snug">
                {article.title}
              </h3>

              <div
                className="text-gray-400 text-sm flex-grow line-clamp-3 mb-6"
                dangerouslySetInnerHTML={{
                  __html:
                    article.body.length > 160
                      ? article.body.slice(0, 160) + "..."
                      : article.body,
                }}
              />

              {/* ✅ FIXED BUTTON */}
              <a
                href={`/blogs/${article.slug}`}
                className="mt-auto text-center border border-green-500 text-green-400
                           py-3 rounded-lg font-medium
                           hover:bg-green-500 hover:text-black
                           transition-all duration-300"
              >
                Read More
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
