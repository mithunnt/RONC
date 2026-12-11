import { defineQuery } from "next-sanity";

export const HOME_QUERY = defineQuery(`{
  "settings": *[_id == "siteSettings"][0],
  "services": *[_type == "service"] | order(order asc),
  "ministries": *[_type == "ministry"] | order(order asc),
  "leaders": *[_type == "leader"] | order(order asc)
}`);
