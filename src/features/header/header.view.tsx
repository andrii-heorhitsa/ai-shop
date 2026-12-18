import Link from "next/link";
import styles from "./header.module.css";

export type NavLink = {
  label: string;
  href: string;
};

type HeaderViewProps = {
  navLinks: NavLink[];
};

export function HeaderView({ navLinks }: HeaderViewProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <button type="button" className={styles.burger} aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M3 6h18M3 12h18M3 18h18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <Link href="/" className={styles.logo}>
          AI SHOP
        </Link>

        <nav className={styles.nav} aria-label="Main">
          <ul className={styles.navList}>
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                {href.startsWith("/") ? (
                  <Link href={href} className={styles.navLink}>
                    {label}
                  </Link>
                ) : (
                  <a href={href} className={styles.navLink}>
                    {label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a href="#" className={styles.iconLink} aria-label="Cart">
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M3 4h2l2.4 11h11.2L21 7H6.2M10 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm9 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a href="#" className={styles.iconLink} aria-label="Profile">
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <circle
                cx="12"
                cy="12"
                r="9"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle
                cx="12"
                cy="10"
                r="3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M6.5 18.5c1.2-2 3.2-3 5.5-3s4.3 1 5.5 3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
