import { GetServerSideProps } from "next";
import Image from "next/image";
import Head from "next/head";

interface Article {
  title: string;
  body: string;
  imageUrl?: string;
  createdAt: string;
  author?: string;
  category?: string;
}

export default function BlogSlug({ article }: { article: Article }) {
  if (!article) {
    return <div className="text-center mt-20">Blog not found</div>;
  }

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "2-digit",
  }).format(new Date(article.createdAt));

  return (
    <>
      <Head>
        <title>{article.title}</title>
        <meta name="description" content={article.title} />
      </Head>

      <main className="bg-black text-white min-h-screen">
        <div className="max-w-3xl mx-auto px-4 py-16">
          {/* Breadcrumb */}
          <p className="text-gray-400 text-sm mb-6">
            Home / Blog / <span className="text-white">{article.title}</span>
          </p>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold leading-snug mb-4">
            {article.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap gap-4 text-gray-400 text-sm mb-10">
            <span>{article.author || "Plugflare Team"}</span>
            <span>{formattedDate}</span>
            {article.category && (
              <span className="bg-gray-800 px-2 py-1 rounded text-xs">
                {article.category}
              </span>
            )}
          </div>

          {/* Image */}
          {article.imageUrl && (
            <div className="flex justify-center mb-8">
              <Image
                src={article.imageUrl}
                alt={article.title}
                width={800}
                height={450}
                className="rounded-lg max-w-[700px] h-[400px] object-cover"
                priority
              />
            </div>
          )}

          {/* Content */}
          <div className="mt-8">
            {/* Intro / Supporting Text */}
            <p className="mb-6 text-lg text-gray-300 leading-relaxed">
              EV charging infrastructure is expanding rapidly, making electric
              vehicles more accessible, reliable, and convenient for everyday
              use.
            </p>

            <article
              className="prose prose-invert max-w-none text-gray-200 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: article.body }}
            />
          </div>
        </div>
      </main>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/article/${params?.slug}`
  );

  if (!res.ok) return { notFound: true };

  const article = await res.json();

  return {
    props: { article },
  };
};
