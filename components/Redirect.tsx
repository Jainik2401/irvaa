/** A static export has no server redirects, so old links are forwarded by the page itself. */
export default function Redirect({ to }: { to: string }) {
  return (
    <section>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <div className="full center">
        <p className="lead">
          Redirecting… <a href={to}>Continue</a>
        </p>
      </div>
    </section>
  );
}
