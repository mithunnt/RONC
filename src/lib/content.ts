import type { PortableTextBlock } from "next-sanity";
import { client } from "@/sanity/client";
import { HOME_QUERY } from "@/sanity/queries";
import { urlFor } from "@/sanity/image";

export type Service = { name: string; day: string; time: string; online?: boolean };
export type Ministry = { title: string; icon?: string; description?: string };
export type Leader = { name: string; role?: string; photoUrl?: string };
export type Settings = {
  announcement?: string;
  announcementLink?: string;
  heroTitle: string;
  heroText?: string;
  heroImageUrl?: string;
  aboutTitle?: string;
  aboutText?: PortableTextBlock[];
  aboutParagraphs?: string[];
  mission?: string;
  vision?: string;
  beliefs?: string;
  pastorSearchNote?: string;
  address?: string;
  phone?: string;
  email?: string;
  giveUrl?: string;
  youtube?: string;
  facebook?: string;
  instagram?: string;
};
export type HomeContent = { settings: Settings; services: Service[]; ministries: Ministry[]; leaders: Leader[] };

/** Content from the current site, shown until it is entered in the admin. */
export const DEFAULT_CONTENT: HomeContent = {
  settings: {
    announcement: "Christmas services coming soon. See this week's schedule",
    announcementLink: "#services",
    heroTitle: "Rooted in the Word. Open to every nation.",
    heroText:
      "A Spirit-filled church family in Norwalk, California, worshipping together in English, Hindi and Malayalam. Wherever you come from, you belong here.",
    heroImageUrl: "https://static.wixstatic.com/media/8a468a_708bba4e04ce4e7fbecaca5bfc338507~mv2.jpg",
    aboutTitle: "A church for every nation, tribe and language",
    aboutParagraphs: [
      "Rock of the Nations began in 1993 as the India Pentecostal Assembly of Los Angeles. We changed our name so our doors, and our hearts, would be open to people of every nationality, color and background.",
      "Today we are a vibrant Pentecostal family, guided by Scripture and empowered by the Holy Spirit, worshipping together in English, Hindi and Malayalam.",
    ],
    mission:
      "To extend the love of Christ in practical ways, so people of every nation encounter the saving grace of our Heavenly Father.",
    vision:
      "A world changed by Christ's love and truth, and a community united in faith that brings healing, hope and restoration.",
    beliefs: "A Spirit-filled life rooted in the Bible, lived out with compassion, truth and love.",
    pastorSearchNote: "We are prayerfully searching for our next Senior Pastor.",
    address: "13216 Fairford Ave, Norwalk, CA 90650",
    phone: "(562) 357-7102",
    email: "pastor@rockofthenationschurch.org",
    giveUrl: "https://www.rockofthenationschurch.org/give",
    youtube: "https://www.youtube.com/@rockofthenationschurch",
    facebook: "https://www.facebook.com/RockoftheNation",
  },
  services: [
    { day: "Sunday", name: "English Service", time: "9:30 AM" },
    { day: "Sunday", name: "Sunday School", time: "10:45 AM" },
    { day: "Sunday", name: "Malayalam & Hindi Service", time: "11:30 AM" },
    { day: "Sunday", name: "Youth Service", time: "12:15 PM" },
    { day: "Sunday", name: "Lunch & Fellowship", time: "1:30 PM" },
    { day: "Tuesday", name: "Intercessory Prayer", time: "8:00 PM", online: true },
    { day: "Wednesday", name: "Midweek Hindi Service", time: "8:00 PM", online: true },
    { day: "Thursday", name: "Fasting Prayer", time: "11:00 AM" },
    { day: "Thursday", name: "Bible Study", time: "8:00 PM", online: true },
    { day: "Saturday", name: "Saturday Night Prayer", time: "7:00 PM" },
  ],
  ministries: [
    { icon: "👧", title: "Children", description: "A safe, age-appropriate place where kids build a relationship with Jesus." },
    { icon: "🔥", title: "Youth & Young Adults", description: "Friendships and faith that grow together, with a youth service every Sunday." },
    { icon: "🌸", title: "Women", description: "Helping women understand their identity in Christ and pursue God's calling." },
    { icon: "📖", title: "Men", description: "Equipping men through the teaching of God's Word." },
    { icon: "🤝", title: "Seniors", description: "Programs and fellowship shaped around the needs of our older members." },
    { icon: "🌍", title: "Missions", description: "Sending our people near and far to share the Gospel with the nations." },
  ],
  leaders: [
    { name: "Sudershan Nunna", role: "Senior Pastor" },
    { name: "Dr. Joy Clement Daniel", role: "Pastor" },
    { name: "Scott Geisinger", role: "Pastor" },
  ],
};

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
