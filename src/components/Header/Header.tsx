import Link from "next/link";
import Content from "../Content";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Content>
        <Link href="/" className={styles.title}>
          Adam Smedberg
        </Link>
      </Content>
    </header>
  );
}
