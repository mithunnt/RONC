/**
 * Copies the built-in default content (from the old site) into Sanity, so editors
 * start from real entries instead of a blank admin. Safe to run more than once:
 * it never overwrites anything already created in the admin.
 *
 * Run from the project folder, after `npx sanity login`:
 *   npx sanity exec scripts/import-current-content.ts --with-user-token
 */
import { getCliClient } from "sanity/cli";
import { DEFAULT_CONTENT } from "../src/lib/defaults";

const client = getCliClient({ apiVersion: "2025-10-01" });
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function run() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { heroImageUrl, logoUrl, aboutParagraphs, ...settings } = DEFAULT_CONTENT.settings;
  const tx = client.transaction();

  tx.createIfNotExists({
    _id: "siteSettings",
    _type: "siteSettings",
    ...settings,
    aboutText: (aboutParagraphs ?? []).map((text, i) => ({
      _type: "block", _key: `p${i}`, style: "normal", markDefs: [],
      children: [{ _type: "span", _key: `s${i}`, text, marks: [] }],
    })),
  });

  const perDay = new Map<string, number>();
  for (const s of DEFAULT_CONTENT.services) {
    const order = (perDay.get(s.day) ?? 0) + 1;
    perDay.set(s.day, order);
    tx.createIfNotExists({ _id: `service-${slug(s.day)}-${slug(s.name)}`, _type: "service", ...s, online: !!s.online, order });
  }
  DEFAULT_CONTENT.ministries.forEach((m, i) =>
    tx.createIfNotExists({ _id: `ministry-${slug(m.title)}`, _type: "ministry", ...m, order: i + 1 }));
  DEFAULT_CONTENT.leaders.forEach((l, i) =>
    tx.createIfNotExists({ _id: `leader-${slug(l.name)}`, _type: "leader", name: l.name, role: l.role, order: i + 1 }));

  await tx.commit();
  console.log("Imported current content. Next, upload the logo, hero photo and leader photos in /studio.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
