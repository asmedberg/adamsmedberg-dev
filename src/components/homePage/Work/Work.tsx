import Image from "next/image";
import Link from "next/link";
import { sanityFetch } from "@/sanity/lib/live";
import { urlFor } from "@/sanity/lib/image";
import { getImageDimensions } from "@/sanity/helpers/getImageDimensions";
import { WORKLIST_QUERY } from "@/sanity/lib/queries";
import { SanityImageAssetReference } from "@/sanity/types/sanity.types";
import styles from "./Work.module.css";

type PreviewProps = {
  asset?: SanityImageAssetReference | undefined;
  altText?: string;
};

const Preview = (props: PreviewProps) => {
  const { asset, altText } = props;

  if (!asset) return null;

  const { width, height } = getImageDimensions(asset._ref);
  const src = urlFor(asset).width(1920).url();

  if (!src) return null;

  return <Image src={src} width={width} height={height} alt={altText ?? "Work Thumbnail"} className={styles.image} />;
};

export default async function Work() {
  const { data } = await sanityFetch({ query: WORKLIST_QUERY });
  const work = data?.work;

  return (
    <section className={styles.section}>
      {work?.map(w => (
        <Link key={w._id} href={w.slug!}>
          <figure className={styles.figure}>
            <Preview asset={w.preview?.asset} altText={w.preview?.altText} />
            <figcaption className={styles.caption}>
              <h2>{w.title}</h2>
              {w.category ? <span>{w.category}</span> : null}
            </figcaption>
          </figure>
        </Link>
      ))}
    </section>
  );
}
