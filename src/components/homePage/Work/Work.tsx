import Image from "next/image";
import Link from "next/link";
import { sanityFetch } from "@/sanity/lib/live";
import { urlFor } from "@/sanity/lib/image";
import { getImageDimensions } from "@/sanity/helpers/getImageDimensions";
import { WORKLIST_QUERY } from "@/sanity/lib/queries";
import Content from "@/components/Content";
import StackList from "@/components/StackList";
import styles from "./Work.module.css";

type AssetType = {
  _ref: string;
  _type: string;
};

type PreviewProps = {
  asset?: AssetType;
  altText?: string;
  eager?: boolean;
};

const Preview = (props: PreviewProps) => {
  const { asset, altText, eager } = props;

  if (!asset) return null;

  const { width, height } = getImageDimensions(asset._ref);
  const src = urlFor(asset).width(1920).url();

  if (!src) return null;

  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={altText ?? "Work Thumbnail"}
      className={styles.image}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
    />
  );
};

export default async function Work() {
  const { data } = await sanityFetch({ query: WORKLIST_QUERY });
  const work = data?.work;

  return (
    <section className={styles.section}>
      <Content>
        {work?.map((w, i) => (
          <div key={w._id} className={styles.item}>
            <div className={styles.details}>
              <h2 className={styles.title}>{w.title}</h2>
              <p className={styles.category}>{w.category}</p>
              <p className={styles.description}>{w.description}</p>
              <StackList stack={w.stack} />
              <Link href={`/${w.slug}`} className={styles.link}>
                View Project
              </Link>
            </div>
            <Preview asset={w.preview?.asset} altText={w.preview?.altText} eager={i === 0} />
          </div>
        ))}
      </Content>
    </section>
  );
}
