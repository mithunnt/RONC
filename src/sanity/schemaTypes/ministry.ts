import { defineField, defineType } from "sanity";

export const ministry = defineType({
  name: "ministry",
  title: "Ministries",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "icon", title: "Icon (an emoji)", type: "string", initialValue: "✝️" }),
    defineField({ name: "description", title: "Short description", type: "text", rows: 2 }),
    defineField({ name: "order", title: "Display order", type: "number", initialValue: 1 }),
  ],
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
});
