import { getConfiguredSupabase, getSupabase } from "./library/supabase";

export const links = {
  application: "https://airtable.com/app2hrafmAxA4UqS1/pagf5MvQNrQPrPdCs/form",
  promotion:
    "https://docs.google.com/forms/d/e/1FAIpQLSelzFKUNNeiM1E8O-noQHDR_KPyCGBOoNzMC1SpJ-JXUKthfw/viewform",
  feedback:
    "https://docs.google.com/forms/d/e/1FAIpQLSeYWJnaCX4dcdy8x1UOs00Jn5R7rZS_s4E9E5BeUUwGqyk4Mg/viewform",
  instagram: "https://www.instagram.com/adobe.uofu/",
};

export const contactEmail = "adobe_ambassadors@utah.edu";

export const resources = [
  {
    id: "commons",
    title: "Adobe Creative Commons",
    description:
      "Find the University of Utah’s campus Adobe space and student support.",
    image: "/assets/images/adobe-creative-commons-crop.jpg",
    width: 704,
    height: 1200,
    alt: "The Creative Commons sign and red Adobe logo on a yellow wall",
    href: "https://digitallearning.utah.edu/adobe/",
  },
  {
    id: "express",
    title: "Adobe Express for students",
    description:
      "Start a poster, presentation, or social graphic with free student tools.",
    href: "https://www.adobe.com/express/learn/students?sdid=7WQ45TZ5&mv=social&_branch_match_id=1646349286975075717&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXT0zJT0otLkgsyi7ILy7RSywo0MvJzMvWTy6McrQw8Kr080myrytKTUstKsrMS49PKsovL04tsnXOKMrPTQUA6NmF%2BEUAAAA%3D",
  },
  {
    id: "tutorials",
    title: "Adobe Creative Cloud tutorials",
    description:
      "Follow step-by-step lessons in design, photo editing, video, and more.",
    href: "https://creativecloud.adobe.com/learn",
  },
];

export const eventTimeZone = "America/Denver";

const eventDateFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: eventTimeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function getEventDate(value) {
  const { year, month, day } = Object.fromEntries(
    eventDateFormat.formatToParts(value).map(({ type, value }) => [type, value]),
  );
  return `${year}-${month}-${day}`;
}

export async function getEvents(signal) {
  const { data, error } = await getSupabase()
    .from("events")
    .select("id, title, starts_at, ends_at, location, is_online, description, location_url, rsvp_url, category")
    .order("starts_at")
    .order("id")
    .abortSignal(signal);

  if (error) throw error;
  return data.map((row) => {
    const startsAt = new Date(row.starts_at);

    return {
      id: row.id,
      title: row.title,
      date: getEventDate(startsAt),
      startsAt,
      endsAt: new Date(row.ends_at),
      category: row.category?.trim(),
      description: row.description,
      location: { name: row.location, url: row.location_url, isOnline: row.is_online },
      registrationUrl: row.rsvp_url,
    };
  });
}

export async function getBoardMembers(signal) {
  const supabase = getConfiguredSupabase();
  if (!supabase) {
    console.log("Supabase connection error");
    return;
  }

  // Keep bigint IDs exact when using them as React keys.
  const { data, error } = await supabase
    .from("board_members")
    .select("id::text, name, role, major, photo:photo_url")
    .order("id")
    .abortSignal(signal);

  if (error) throw error;
  return data;
}
