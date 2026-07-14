import Content from "../Content";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Content>
        <div className={styles.layout}>
          <div>
            <h3>Get In Touch</h3>
            <a href="mailto:asmedberg@gmail.com">asmedberg@gmail.com</a>
          </div>
          <div>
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
          </div>
        </div>
        <div className={styles.copy}>
          <small>&copy; {new Date().getFullYear()} Adam Smedberg</small>
        </div>
      </Content>
    </footer>
  );
}
