import Footer from "@components/Footer/Footer";
import { NavBar } from "@components/NavBar/NavBar";
import { FontBody, FontHeading } from "@lib/fonts";
import { getNavLinks } from "@lib/writing";
import GoogleCaptchaWrapper from "@providers/GoogleReCaptcha";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jadurani Davalos | Software Engineer",
  metadataBase: new URL("https://www.jadurani.me"),
  openGraph: {
    title: "Jadurani Davalos | Software Engineer",
    images: "/opengraph-image.jpg",
    locale: "en_US",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // One menu for every page: Writing shows once a post is published.
  const links = await getNavLinks();
  return (
    <html lang="en">
      <body className={`${FontHeading.variable} ${FontBody.variable}`}>
        <GoogleCaptchaWrapper>
          <NavBar links={links} />
          {children}
          <Footer links={links} />
        </GoogleCaptchaWrapper>
      </body>
    </html>
  );
}
