// app/components/AboutBox.tsx
// SERVER COMPONENT: no "use client", no hooks, no browser events.
// It is rendered to HTML on the server, so search engines see the full content.
//
// Citation: layout adapted from the Bootstrap 5.3 "Heroes" example
// ("Centered hero" + "Vertically centered hero" sections), Bootstrap team,
// https://getbootstrap.com/docs/5.3/examples/heroes/ (MIT License).
// HTML converted to JSX with https://transform.tools/html-to-jsx

import Link from "next/link";

export default function AboutBox() {
  return (
    <div className="container col-xxl-8 px-4 py-5">
      <div className="px-4 py-5 my-3 text-center">
        <h1 className="display-5 fw-bold text-body-emphasis">About My Music</h1>
        <div className="col-lg-8 mx-auto">
          <p className="lead mb-4">
            My Music is a full-stack album catalog. The React UI and the REST API
            now live together in one Next.js project, deployed as a single app on Vercel.
          </p>
          <div className="row text-start g-4 py-3">
            <div className="col-md-6">
              <h5 className="fw-bold">The Boss</h5>
              <p className="mb-0">Hugo Nkusi Singiza</p>
              <p className="text-muted">Developer, CST-391, Grand Canyon University</p>
            </div>
            <div className="col-md-6">
              <h5 className="fw-bold">Built With</h5>
              <p className="mb-0">Next.js App Router, React, TypeScript</p>
              <p className="text-muted">Bootstrap 5, PostgreSQL (Neon), Vercel</p>
            </div>
          </div>
          <p className="small text-muted">
            This page is a server component: its HTML is built on the server, not in the browser.
          </p>
          <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
            <Link href="/" className="btn btn-primary btn-lg px-4 gap-3">
              Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
