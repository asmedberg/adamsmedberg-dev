import { defineType, defineField } from "sanity";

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
      name: "work",
      title: "Work",
      type: "array",
      of: [{ type: "reference", to: [{ type: "work" }] }]
    })
  ]
});
