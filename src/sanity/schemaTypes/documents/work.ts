import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "work",
  title: "Work",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: Rule => Rule.required()
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96
      },
      validation: Rule => [
        Rule.required(),
        // check if slug has spaces
        Rule.custom(slug => {
          if (slug?.current?.includes(" ")) {
            return "Slugs cannot have spaces";
          }
          return true;
        }),
        // check if slug has uppercase letters
        Rule.custom(slug => {
          if (slug?.current !== slug?.current?.toLowerCase()) {
            return "Slugs must be lowercase";
          }
          return true;
        })
      ]
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text"
    }),
    defineField({
      name: "preview",
      title: "Preview",
      type: "image",
      fields: [
        defineField({
          name: "altText",
          title: "Alt Text",
          type: "string",
          validation: Rule => Rule.required()
        })
      ]
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string"
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string"
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "string"
    }),
    defineField({
      name: "stack",
      title: "Stack",
      type: "array",
      of: [defineArrayMember({ type: "string" })]
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "array",
      of: [
        defineArrayMember({
          title: "Block",
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H1", value: "h1" },
            { title: "H2", value: "h2" },
            { title: "H3", value: "h3" },
            { title: "H4", value: "h4" }
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" }
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
              { title: "Code", value: "code" }
            ],
            annotations: [
              {
                title: "URL",
                name: "link",
                type: "object",
                fields: [
                  {
                    title: "URL",
                    name: "href",
                    type: "url"
                  }
                ]
              }
            ]
          }
        })
      ]
    }),
    defineField({
      name: "visuals",
      title: "Visuals",
      type: "array",
      of: [
        defineArrayMember({
          name: "image",
          title: "Image",
          type: "image",
          fields: [
            defineField({
              name: "altText",
              title: "Alt Text",
              type: "string",
              validation: Rule => Rule.required()
            })
          ]
        }),
        defineArrayMember({
          name: "video",
          title: "Video",
          type: "file",
          options: {
            accept: "video/mp4,video/webm"
          },
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string"
            }),
            defineField({
              name: "iosFallback",
              title: "iOS Fallback (MOV)",
              type: "file",
              options: {
                accept: "video/quicktime,.mov"
              },
              description: "MOV file for Safari/iOS transparency support."
            }),
            defineField({
              name: "poster",
              title: "Poster",
              type: "image",
              description:
                "The image that will be displayed before the video plays. Typically the first frame of the video.",
              validation: Rule => Rule.required()
            })
          ]
        })
      ]
    })
  ]
});
