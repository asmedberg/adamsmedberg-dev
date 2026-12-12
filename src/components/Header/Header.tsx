import Link from "next/link";
import Content from "../Content";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Content>
        <nav className={styles.nav}>
          <Link href="/" className={styles.link}>
            <svg
              className={styles.icon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 11L12 3l9 8" />
              <path d="M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10" />
            </svg>
            <span className={styles.srOnly}>Home</span>
          </Link>
          <div className={styles.navLinks}>
            <Link href="/#about" className={styles.navLink}>
              About
            </Link>
            <a href="/adam-smedberg-resume.pdf" download className={styles.navLink}>
              Resume<span className={styles.srOnly}> (PDF)</span>
            </a>
            <a href="#contact" className={styles.navLink}>
              Contact
            </a>
          </div>
        </nav>
      </Content>
    </header>
  );
}
