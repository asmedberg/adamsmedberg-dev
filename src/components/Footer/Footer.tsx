import Content from "../Content";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Content>
        <div className={styles.layout}>
          <div>
            <div className={styles.contact}>
              <h3>Get In Touch</h3>
              <a href="mailto:asmedberg@gmail.com">asmedberg@gmail.com</a>
            </div>
            <div className={styles.extras}>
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
              </ul>
            </div>
          </div>
          <div className={styles.work}>
            <h3>Let&rsquo;s Work Together</h3>
            <p>Currently open to full-time and contract opportunities.</p>
            <p>
              I build websites and interactive experiences for businesses of all sizes, from small agencies to
              enterprise brands. Available on an hourly or project basis for web development, CMS builds, and custom
              interactive work.
            </p>
            <p>
              See more here:{" "}
              <a href="https://out-of-site.com" target="_blank" rel="noreferrer noopener">
                Out of Site - https://out-of-site.com
              </a>
            </p>
          </div>
        </div>
        <div className={styles.copy}>
          <small>&copy; {new Date().getFullYear()} Adam Smedberg</small>
        </div>
      </Content>
    </footer>
  );
}
