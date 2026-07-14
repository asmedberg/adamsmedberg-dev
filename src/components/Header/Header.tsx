import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <Link href="/" className={styles.title}>
          Adam Smedberg
        </Link>
      </div>
    </header>
  );
}
