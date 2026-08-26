import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { SiteNav } from "./site-nav";
import "./globals.css";

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="refuse-band">
        <header>
          <strong>{SITE.mark}</strong>
          <SiteNav />
        </header>
        <main>{children}</main>
        <footer>
          Public leaf for {SITE.mark}. Author {SITE.author.name}. Not a journal
          article. No figures and no numeric results are hosted here.
        </footer>
      </body>
    </html>
  );
}
