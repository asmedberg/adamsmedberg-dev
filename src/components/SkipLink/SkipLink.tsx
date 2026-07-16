import styles from "./SkipLink.module.css";

export default function SkipLink({ href = "#main" }: { href?: string }) {
  return (
    <a href={href} className={styles.skipLink}>
      Skip to content
    </a>
  );
}
