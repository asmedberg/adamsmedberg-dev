import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortableText, PortableTextComponents } from "next-sanity";
import { client } from "@/sanity/lib/client";
import { sanityFetch } from "@/sanity/lib/live";
import { urlFor } from "@/sanity/lib/image";
import { getImageDimensions } from "@/sanity/helpers/getImageDimensions";
import { getFileAsset } from "@/sanity/helpers/getFileAsset";
import { WORKS_QUERY, WORK_QUERY } from "@/sanity/lib/queries";
import { SanityFileAssetReference, SanityImageAssetReference } from "@/sanity/types/sanity.types";
import Content from "@/components/Content";
import StackList from "@/components/StackList";
import styles from "./page.module.css";

export async function generateStaticParams() {
  try {
    const works = await client.fetch(WORKS_QUERY);

    return works.map(w => ({
      slug: w.slug?.current
    }));
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

const textComponents: PortableTextComponents = {
  block: {
    h1: ({ children }) => <h1 className={styles.headingOne}>{children}</h1>,
    h2: ({ children }) => <h2 className={styles.headingTwo}>{children}</h2>,
    h3: ({ children }) => <h3 className={styles.headingThree}>{children}</h3>,
    h4: ({ children }) => <h4 className={styles.headingFour}>{children}</h4>,
    normal: ({ children }) => <p className={styles.normal}>{children}</p>
  },
  marks: {
    link: ({ children, value }) => (
      <Link href={value.href} target="_blank" rel="noreferrer noopener" className={styles.link}>
        {children}
      </Link>
    )
  }
};

type WorkImageProps = {
  asset: SanityImageAssetReference | undefined;
  altText: string | undefined;
};

const WorkImage = (props: WorkImageProps) => {
  const { asset, altText } = props;

  if (!asset) return null;

  const url = urlFor(asset).width(1200).url();
  const { width, height } = getImageDimensions(asset._ref);

  return <Image src={url} width={width} height={height} alt={altText ?? "Image or work."} className={styles.image} />;
};

type WorkVideoProps = {
  asset: SanityFileAssetReference | undefined;
  title: string | undefined;
  iosFallback: SanityFileAssetReference | undefined;
  poster: SanityImageAssetReference | undefined;
};

const WorkVideo = (props: WorkVideoProps) => {
  const { asset, title, iosFallback, poster } = props;

  if (!asset || !poster) return null;

  const posterUrl = urlFor(poster).width(1200).url();
  const video = getFileAsset(asset._ref);

  return (
    <video className={styles.video} poster={posterUrl} controls playsInline>
      {iosFallback && <source src={getFileAsset(iosFallback._ref).url} type="video/quicktime" />}
      <source src={video.url} type={`video/${video.extension}`} />
      {title ? `Video: ${title}` : "Work video"}
    </video>
  );
};

export default async function Page(props: PageProps<"/[slug]">) {
  const params = await props.params;
  const { data: work } = await sanityFetch({ query: WORK_QUERY, params });

  if (!work) notFound();

  return (
    <main id="main">
      <section className={`${styles.section} ${styles.hero}`}>
        <Content>
          <h1 className={styles.headingOne}>{work.title}</h1>
          <p className={styles.category}>{work.category}</p>
          <p className={styles.description}>{work.description}</p>
        </Content>
      </section>
      <section className={styles.section}>
        <Content>
          <div className={styles.layout}>
            <div className={styles.text}>
              <PortableText value={work.content} components={textComponents} />
              <StackList stack={work.stack} />
            </div>
            <div className={styles.visuals}>
              {work.visuals?.map(v => (
                <div key={v._key} className={styles.visualItem}>
                  {v._type === "image" ? (
                    <WorkImage asset={v.asset} altText={v.altText} />
                  ) : v._type === "video" ? (
                    <WorkVideo
                      asset={v.asset}
                      title={v.title}
                      iosFallback={v.iosFallback?.asset}
                      poster={v.poster?.asset}
                    />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </Content>
      </section>
    </main>
  );
}
