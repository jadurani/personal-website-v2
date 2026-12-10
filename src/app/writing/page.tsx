import { NavBar } from "@components/NavBar/NavBar";
import { formatPostDate, getPosts } from "@lib/writing";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Writing | Jadurani Davalos",
  description:
    "Articles on software engineering and the projects behind this portfolio, by Jadurani Davalos.",
};

export default async function WritingPage() {
  const posts = await getPosts();

  return (
    <>
      <NavBar />

      <main className="max-w-3xl container mx-auto px-8 pb-16">
        <h1 className="text-h2 md:text-h1 font-heading font-bold pb-8 border-b-2 border-tuna/5">
          Writing
        </h1>

        {posts.length === 0 ? (
          <p className="py-8 text-tuna/60">No posts yet.</p>
        ) : (
          <ul>
            {posts.map((post) => (
              <li key={post.slug} className="py-8 border-b-2 border-tuna/5">
                <article>
                  <h2 className="font-heading font-bold text-h4 md:text-h3 leading-tight">
                    <Link
                      href={`/writing/${post.slug}`}
                      className="text-tuna hover:text-verdigris-shadow">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="pt-2 text-body2 text-tuna/60">
                    <time dateTime={post.date}>
                      {formatPostDate(post.date)}
                    </time>
                    {post.draft && (
                      <span className="ml-3 uppercase tracking-wide text-error">
                        Draft
                      </span>
                    )}
                  </p>
                  <p className="pt-3 leading-loose text-tuna/80">
                    {post.description}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
