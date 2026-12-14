import type { APIRoute } from "astro";
import config from ".astro/config.generated.json";
import social from "@/config/social.json";
import { getCollectionCTM, getEntryCTM } from "@/lib/contentParser.astro";
import { getHomepageCMS } from "@/lib/directus-loader";
import extractSlug from "@/lib/utils/extractSlug";

// Data behind the site's WebMCP tools (see WebMCP.astro), emitted at build
// time as /webmcp-data.json. It reads the same sources as the pages, so what an
// agent gets never drifts from what the site shows.

/** Turns the site's HTML / markdown snippets into plain text for an agent. */
const plain = (text = "") =>
  text
    .replace(/<br\s*\/?>/gi, " · ")
    .replace(/<[^>]+>/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();

export const GET: APIRoute = async () => {
  const absolute = (path: string) => new URL(path, config.site.baseUrl).href;

  // Same order as the banner: the CMS value first, the local section second.
  const cms = await getHomepageCMS();
  const banner = (await getEntryCTM("sections", "banner"))?.data as
    { title?: string } | undefined;

  // Only the contact links the site itself publishes (src/config/social.json).
  const contactLink = (label: string) =>
    social.main
      .find((item) => item.enable && item.label === label)
      ?.url.replace(/^(mailto|tel):/, "");

  const profile = {
    name: config.site.title,
    headline: plain(cms?.banner_title || banner?.title),
    summary: plain(config.site.description),
    location: config.settings.contactInfo.address,
    website: absolute("/"),
    cv: absolute(config.settings.headerOffcanvas.button.url),
    contact: {
      email: contactLink("email"),
      phone: contactLink("phone"),
      linkedin: contactLink("linkedin"),
      github: contactLink("github"),
    },
  };

  const folder = config.settings.portfolioFolder as "portfolio";
  const projects = (await getCollectionCTM(folder, undefined)).map((entry) => ({
    title: entry.data.title,
    url: absolute(`/${folder}/${extractSlug(entry).split("/").pop()}/`),
    description: plain(entry.data.description),
    categories: entry.data.categories ?? [],
    details: Object.fromEntries(
      (entry.data.information ?? []).map(({ label, value }) => [
        label.replace(/:\s*$/, ""),
        plain(value),
      ]),
    ),
  }));

  return new Response(JSON.stringify({ profile, projects }), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
