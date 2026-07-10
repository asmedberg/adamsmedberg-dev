import { defineQuery } from "next-sanity";

export const HOME_QUERY = defineQuery(`
  *[_type == "homePage"][0]{
    ...,
    "work": work[]->{
      _id,
      category,
      date,
      preview
    }
  }
`);

export const WORKLIST_QUERY = defineQuery(`
  *[_type == "homePage"][0]{
    work[]->{
      _id,
      title,
      "slug": slug.current,
      category,
      date,
      preview
    }
  }
`);

export const WORKS_QUERY = defineQuery(`
  *[_type=="work" && defined(slug)]
`);

export const WORK_QUERY = defineQuery(`
  *[_type=="work" && slug.current == $slug][0]
`);
