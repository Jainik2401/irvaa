import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <div className="full center">
        <p className="number" aria-hidden="true">404</p>
        <h1>This page wandered off</h1>
        <p className="lead">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="actions">
          <Link className="btn primary" href="/">Go home</Link>
          <Link className="btn" href="/contact">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
