export type NavLink = {
  label: string;
  path: string;
};

/**
 * The header and footer menu. Writing appears only when there is something
 * to read (see getNavLinks in src/lib/writing.ts). Client-safe: no file access.
 */
export function navLinks({ hasWriting }: { hasWriting: boolean }): NavLink[] {
  return [
    { label: "Home", path: "/" },
    { label: "Projects", path: "/projects" },
    ...(hasWriting ? [{ label: "Writing", path: "/writing" }] : []),
    { label: "Contact Me", path: "/contact-me" },
  ];
}
