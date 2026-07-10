import { sanityFetch } from "@/sanity/lib/live";
import { HERO_QUERY } from "@/sanity/lib/queries";
import styles from "./Hero.module.css";

export default async function Hero() {
  const { data } = await sanityFetch({ query: HERO_QUERY });

  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <h1 className={styles.title}>{data?.title}</h1>
        <p className={styles.intro}>{data?.intro}</p>
      </div>
    </section>
  );
}
