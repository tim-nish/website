import type { ReactNode } from "react";
import NewsletterCapture from "../components/NewsletterCapture";

interface SiteLayoutProps {
  children: ReactNode;
}

/**
 * Shared chrome for generated content pages. The primary nav holds the three
 * sections that have something to read (Projects, Writing, About); the footer
 * links the smaller ones. Publications and Products return to the nav when
 * they hold a record. `/products/<slug>/` pages use ReducedChromeLayout
 * instead of this component.
 */
function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <>
      <header className="site-header">
        <a className="site-wordmark" href="/">
          Tomoya Imanishi
        </a>
        <nav aria-label="Primary">
          <a href="/projects/">Projects</a>
          <a href="/writing/">Writing</a>
          <a href="/about/">About</a>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <NewsletterCapture
          variant="footer"
          heading="Get updates on new projects and benchmarks."
        />
        <p className="site-footer-links">
          <a href="/projects/">Projects</a>
          <a href="/writing/">Writing</a>
          <a href="/benchmarks/">Benchmarks</a>
          <a href="/notes/">Working notes</a>
          <a href="/about/">About</a>
          <a href="/feed.xml">Feed</a>
        </p>
        <p className="site-footer-links">
          <a href="https://github.com/tim-nish">GitHub</a>
          <a href="https://dev.to/timnish">DEV</a>
          <a href="https://www.linkedin.com/in/nowwest/">LinkedIn</a>
          <a href="mailto:tomoya.imanishi.ti@gmail.com">Email</a>
        </p>
        <p className="site-footer-copyright">© {new Date().getFullYear()} Tomoya Imanishi</p>
      </footer>
    </>
  );
}

export default SiteLayout;
