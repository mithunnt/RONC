import type { StructureResolver } from "sanity/structure";

/** Keeps "Homepage & church info" as a single editable page instead of a list. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Church website")
    .items([
      S.listItem()
        .title("Homepage & church info")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.documentTypeListItem("service").title("Service times"),
      S.documentTypeListItem("ministry").title("Ministries"),
      S.documentTypeListItem("leader").title("Leadership"),
    ]);
