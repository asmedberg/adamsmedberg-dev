import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <h3>External Links</h3>
        <ul className={styles.links}>
          <li className={styles.link}>
            <a href="https://linkedin.com/in/asmedberg" target="_blank" rel="noreferrer noopener">
              LinkedIn
            </a>
          </li>
          <li className={styles.link}>
            <a href="https://github.com/asmedberg" target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
          </li>
          <li className={styles.link}>
            <a href="https://out-of-site.com" target="_blank" rel="noreferrer noopener">
              Out of Site
            </a>
          </li>
        </ul>
        <div className={styles.copy}>
          <small>&copy; {new Date().getFullYear()} Adam Smedberg</small>
        </div>
      </div>
    </footer>
  );
}
