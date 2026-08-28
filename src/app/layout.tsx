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
      {/* The footer used to list what this site is not: not a journal article,
          no figures, no numeric results. Saying so is itself a statement about
          an unpublished paper, and a repository index has no reason to make
          one. It names the project and its author. */}
      <body className="site-band">
        <header>
          <strong>{SITE.mark}</strong>
          <SiteNav />
        </header>
        <main>{children}</main>
        <footer>
          {SITE.mark}. Author {SITE.author.name}.
        </footer>
      </body>
    </html>
  );
}
