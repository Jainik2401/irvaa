/** IRVAA mark: a rounded blue tile with an open ring, plus the name. */
export default function Logo() {
  return (
    <span className="brand">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#0a76bf" />
        <circle cx="16" cy="16" r="8" fill="none" stroke="#fff" strokeWidth="4" />
        <circle cx="16" cy="16" r="2" fill="#fff" />
      </svg>
      IRVAA
    </span>
  );
}
