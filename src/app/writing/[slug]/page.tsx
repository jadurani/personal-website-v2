import { NavBar } from "@components/NavBar/NavBar";
import { formatPostDate, getPost, getPosts, importPost } from "@lib/writing";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

// Only the posts listed below exist; any other slug (including a draft in
// production) is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
  props: PageProps<"/writing/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Jadurani Davalos`,
    description: post.description,
  };
}

export default async function WritingPostPage(
  props: PageProps<"/writing/[slug]">
) {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) notFound();

  const { default: Content } = await importPost(slug);

  return (
    <>
      <NavBar />

      <main className="max-w-3xl container mx-auto px-8 pb-16">
        <article>
          <header className="pb-8 border-b-2 border-tuna/5">
            <h1 className="text-h2 md:text-h1 font-heading font-bold leading-tight">
              {post.title}
            </h1>
            <p className="pt-4 text-body2 text-tuna/60">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              {post.draft && (
                <span className="ml-3 uppercase tracking-wide text-error">
                  Draft
                </span>
              )}
            </p>
          </header>

          <div className="pt-4 leading-loose text-tuna/80 break-words">
            <Content />
          </div>
        </article>

        <p className="pt-12">
          <Link href="/writing">&larr; All posts</Link>
        </p>
      </main>
    </>
  );
}
