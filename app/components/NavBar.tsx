// app/components/NavBar.tsx
// Shared component (no page.tsx), so it is NOT a route.
// Next.js <Link> replaces react-router-dom's <Link>/<NavLink>.
"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function NavBar() {
  useEffect(() => {
    // Bootstrap's JS bundle (collapse, dropdown, modal) only runs in the browser.
    // @ts-expect-error: Bootstrap's JavaScript bundle lacks TypeScript definitions.
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
      <Link href="/" className="navbar-brand">
        My Music
      </Link>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNavAltMarkup"
        aria-controls="navbarNavAltMarkup"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div className="navbar-nav">
          <Link href="/" className="nav-item nav-link">
            Main
          </Link>
          <Link href="/new" className="nav-item nav-link">
            New
          </Link>
          <Link href="/about" className="nav-item nav-link">
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}
