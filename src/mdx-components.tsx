import type { MDXComponents } from "mdx/types";
import Link from "next/link";

// Links in running text: the darker verdigris and an underline keep them
// readable and recognisable in long paragraphs (plain verdigris is too light
// on the off-white background for body text).
const LINK_CLASS =
  "text-verdigris-shadow underline underline-offset-2 border-b-0 hover:text-verdigris";

// Required by @next/mdx in the App Router. Maps the HTML that Markdown
// produces to the site's type scale and colors, so posts in Writing match the
// project pages.
const components: MDXComponents = {
  a: ({ href = "", ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} className={LINK_CLASS} {...props} />
    ) : (
      <a href={href} className={LINK_CLASS} {...props} />
    ),
  h2: (props) => (
    <h2
      className="font-heading font-bold text-h4 md:text-h3 leading-tight text-tuna mt-12 mb-4"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="font-heading font-bold text-h5 md:text-h4 leading-tight text-tuna mt-10 mb-3"
      {...props}
    />
  ),
  h4: (props) => (
    <h4 className="font-bold text-h6 text-tuna mt-8 mb-2" {...props} />
  ),
  p: (props) => <p className="my-5" {...props} />,
  ul: (props) => (
    <ul
      className="my-5 pl-6 list-disc space-y-2 marker:text-verdigris"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="my-5 pl-6 list-decimal space-y-2 marker:text-verdigris"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="my-6 pl-4 border-l-4 border-verdigris italic text-tuna/70"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-t-2 border-tuna/5" />,
  // Inline code. Inside a code block, `pre` below resets these styles.
  code: (props) => (
    <code
      className="font-mono text-[0.9em] bg-eggshell text-elephant rounded px-1.5 py-0.5 break-words"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="my-6 p-4 rounded bg-elephant text-alabaster text-[0.875rem] leading-relaxed overflow-x-auto [&_code]:bg-transparent [&_code]:text-inherit [&_code]:p-0 [&_code]:text-[1em] [&_code]:break-normal"
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
