import { client } from "@/sanity/client";
import { HOME_QUERY } from "@/sanity/queries";
import { urlFor } from "@/sanity/image";
import { DEFAULT_CONTENT, type HomeContent, type Service, type Settings } from "./defaults";

export * from "./defaults";

const DAY_ORDER = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function groupByDay(services: Service[]) {
  const groups = new Map<string, Service[]>();
  for (const s of services) groups.set(s.day, [...(groups.get(s.day) ?? []), s]);
  return [...groups.entries()].sort((a, b) => DAY_ORDER.indexOf(a[0]) - DAY_ORDER.indexOf(b[0]));
}

/** Reads content from Sanity, filling anything not yet entered from DEFAULT_CONTENT. */
export async function getHomeContent(): Promise<HomeContent> {
  if (!client) return DEFAULT_CONTENT;
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = await client.fetch(HOME_QUERY, {}, { next: { revalidate: 60 } });
    const s = data?.settings ?? {};
    const clean = Object.fromEntries(Object.entries(s).filter(([, v]) => v !== null && v !== ""));
    const settings: Settings = { ...DEFAULT_CONTENT.settings, ...clean };
    if (s.logo?.asset) settings.logoUrl = urlFor(s.logo).height(120).url();
    if (s.heroImage?.asset) settings.heroImageUrl = urlFor(s.heroImage).width(2000).quality(80).url();
    return {
      settings,
      services: data?.services?.length ? data.services : DEFAULT_CONTENT.services,
      ministries: data?.ministries?.length ? data.ministries : DEFAULT_CONTENT.ministries,
      leaders: data?.leaders?.length
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ? data.leaders.map((l: any) => ({ name: l.name, role: l.role, photoUrl: l.photo?.asset ? urlFor(l.photo).width(300).height(300).url() : undefined }))
        : DEFAULT_CONTENT.leaders,
    };
  } catch (err) {
    console.error("Sanity fetch failed, using default content", err);
    return DEFAULT_CONTENT;
  }
}
