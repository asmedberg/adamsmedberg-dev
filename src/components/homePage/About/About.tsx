import { PortableText, PortableTextComponents } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/live";
import { ABOUT_QUERY } from "@/sanity/lib/queries";
import Content from "@/components/Content";
import styles from "./About.module.css";

const textComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className={styles.paragraph}>{children}</p>
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} target="_blank" rel="noreferrer noopener">
        {children}
      </a>
    )
  }
};

export default async function About() {
  const { data } = await sanityFetch({ query: ABOUT_QUERY });
  const about = data?.about;

  if (!about?.length) return null;

  return (
    <section id="about" className={styles.section} aria-labelledby="about-heading">
      <Content>
        <h2 id="about-heading" className={styles.heading}>
          About
        </h2>
        <div className={styles.body}>
          <PortableText value={about} components={textComponents} />
        </div>
      </Content>
    </section>
  );
}
