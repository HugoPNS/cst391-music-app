// app/about/page.tsx
// Route "/about". SERVER COMPONENT (default in the App Router: no "use client").
import type { Metadata } from "next";
import AboutBox from "../components/AboutBox";

export const metadata: Metadata = {
  title: "About - My Music",
};

export default function AboutPage() {
  return (
    <main>
      <AboutBox />
    </main>
  );
}
