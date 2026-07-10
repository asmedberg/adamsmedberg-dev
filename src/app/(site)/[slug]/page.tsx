import { notFound } from "next/navigation";
import { client } from "@/sanity/lib/client";
import { sanityFetch } from "@/sanity/lib/live";
import { WORKS_QUERY, WORK_QUERY } from "@/sanity/lib/queries";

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

export default async function Page(props: PageProps<"/[slug]">) {
  const params = await props.params;
  const { data: work } = await sanityFetch({ query: WORK_QUERY, params });

  if (!work) notFound();

  return <main>Imma work :P</main>;
}
