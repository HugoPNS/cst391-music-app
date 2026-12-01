import type { Metadata } from "next";
// Bootstrap is imported once here, so it is available on every route.
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import NavBar from "./components/NavBar";

const geistSans = { variable: "" };
const geistMono = { variable: "" };

export const metadata: Metadata = {
  title: "My Music - Hugo Nkusi Singiza",
  description: "CST-391 Music App: React UI ported to Next.js",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {/* NavBar is a shared component shown on every page */}
        <NavBar />
        {children}
      </body>
    </html>
  );
}
