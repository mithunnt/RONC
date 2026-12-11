import { defineField, defineType } from "sanity";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const service = defineType({
  name: "service",
  title: "Service times",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "day", title: "Day", type: "string", options: { list: DAYS, layout: "dropdown" }, validation: (r) => r.required() }),
    defineField({ name: "time", title: "Time", type: "string", description: "For example 9:30 AM", validation: (r) => r.required() }),
    defineField({ name: "online", title: "Online", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "Order within the day", type: "number", initialValue: 1 }),
  ],
  orderings: [{ title: "Day and order", name: "dayOrder", by: [{ field: "day", direction: "asc" }, { field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", day: "day", time: "time" }, prepare: ({ title, day, time }) => ({ title, subtitle: `${day} · ${time}` }) },
});
