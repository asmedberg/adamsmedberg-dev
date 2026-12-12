import { defineType, defineField, defineArrayMember } from "sanity";

export default defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string"
    }),
    defineField({
      name: "intro",
      title: "Intro",
      type: "text"
    }),
    defineField({
      name: "work",
      title: "Work",
      type: "array",
      of: [{ type: "reference", to: [{ type: "work" }] }]
    }),
    defineField({
      name: "about",
      title: "About",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" }
            ],
            annotations: [
              {
                title: "URL",
                name: "link",
                type: "object",
                fields: [{ title: "URL", name: "href", type: "url" }]
              }
            ]
          }
        })
      ]
    })
  ],
  preview: {
    prepare() {
      return {
        title: "Home Page"
      };
    }
  }
});
