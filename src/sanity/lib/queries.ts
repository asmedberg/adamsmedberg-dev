import { defineQuery } from "next-sanity";

export const HERO_QUERY = defineQuery(`
  *[_type == "homePage"][0]{
    title,
    intro
  }
`);

export const WORKLIST_QUERY = defineQuery(`
  *[_type == "homePage"][0]{
    work[]->{
      _id,
      title,
      "slug": slug.current,
      category,
      description,
      stack,
      date,
      preview
    }
  }
`);

export const ABOUT_QUERY = defineQuery(`
  *[_type == "homePage"][0]{
    about
  }
`);

export const WORKS_QUERY = defineQuery(`
  *[_type=="work" && defined(slug)]
`);

export const WORK_QUERY = defineQuery(`
  *[_type=="work" && slug.current == $slug][0]
`);
