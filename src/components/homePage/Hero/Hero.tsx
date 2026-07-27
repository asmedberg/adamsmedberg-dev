import { sanityFetch } from "@/sanity/lib/live";
import { HERO_QUERY } from "@/sanity/lib/queries";
import Content from "@/components/Content";
import Sphere from "./Sphere";
import styles from "./Hero.module.css";

export default async function Hero() {
  const { data } = await sanityFetch({ query: HERO_QUERY });

  return (
    <section className={styles.section}>
      <Sphere amplitude={0.1} speed={0.2} position={[1.75, 0, 0]} rotationSpeed={0.5} />
      <Content>
        <h1 className={styles.title}>{data?.title}</h1>
        <p className={styles.intro}>{data?.intro}</p>
      </Content>
    </section>
  );
}
