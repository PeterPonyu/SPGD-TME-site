import type { Metadata } from "next";
import { SiteNav } from "./site-nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "SCPT — mixed-spot composition",
  description:
    "Public leaf for a methods object: mixed-spot TME composition and when a tumor fraction is refused.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="refuse-band">
        <header>
          <strong>SCPT</strong>
          <SiteNav />
        </header>
        <main>{children}</main>
        <footer>
          Static leaf. Not a journal article. No figures and no numeric results
          are hosted here.
        </footer>
      </body>
    </html>
  );
}
