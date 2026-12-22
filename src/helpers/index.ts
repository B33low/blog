import { getCollection } from "astro:content";
import { CollectionType } from "../types";

export const posts = (await getCollection(CollectionType.Blog, ({ data }:any) => {
  // don't return draft posts
  return data.draft !== true;
})).sort((a:any, b:any) =>
  new Date(a.data.date).valueOf() > new Date(b.data.date).valueOf() ? -1 : 1,
);

export const getPostsByLang = (lang?: string) => {
  if (!lang) return posts
  return posts.filter((post:any) => post.slug.startsWith(lang));
};

// Given a post's slug (e.g. "en/are-cnn-dead") and a target language, finds
// the slug of that same article's translation via the shared `translationId`
// frontmatter field. Returns null if this post has no linked translation yet
// (e.g. one language is missing that article), so callers can fall back to
// the journal index instead of a dead link.
export const getTranslatedPostSlug = (currentSlug: string, targetLang: string): string | null => {
  const current = posts.find((post: any) => post.slug === currentSlug);
  const translationId = current?.data?.translationId;
  if (!translationId) return null;
  const match = posts.find(
    (post: any) => post.data.translationId === translationId && post.slug.startsWith(`${targetLang}/`),
  );
  return match ? match.slug.slice(targetLang.length + 1) : null;
};

export const tags = Array.from(
  new Set(
    posts
      .map((post:any) => {
        if (post.data.tags && post.data.tags.length) {
          return post.data.tags;
        }
        return [];
      })
      .flat(),
  ),
).sort();

export const years = Array.from(new Set(posts.map((post:any) => new Date(post.data.date).getFullYear().toString()))).sort();

// Films, photos and paintings live flat, outside the /en /fr folders: the
// picture is the same, only its title is translated.
const published = async (name: any): Promise<any[]> =>
  (await getCollection(name, ({ data }: any) => data.draft !== true)).sort(
    (a: any, b: any) => new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf(),
  );

export const films = await published(CollectionType.Films);
export const photos = await published(CollectionType.Photos);
export const paintings = await published(CollectionType.Paintings);

export type MediaKind = "film" | "photo" | "painting";

// Everything on the homepage, newest first.
export const homeMedia: { kind: MediaKind; entry: any }[] = [
  ...films.map((entry) => ({ kind: "film" as const, entry })),
  ...photos.map((entry) => ({ kind: "photo" as const, entry })),
  ...paintings.map((entry) => ({ kind: "painting" as const, entry })),
]
  .filter(({ entry }) => !entry.data.hideOnHomePage)
  .sort((a, b) => new Date(b.entry.data.date).valueOf() - new Date(a.entry.data.date).valueOf());

const FOLDERS = { film: "films", photo: "photography", painting: "paintings" };
export const mediaUrl = (kind: MediaKind, slug: string, lang: string) => `/${lang}/${FOLDERS[kind]}/${slug}`;

export const postUrl = (post: any) => {
  const [lang, ...slug] = post.slug.split("/");
  return `/${lang}/posts/${slug.join("/")}`;
};

export const isLocalImage = (image: any) => typeof image === "object" && !!image?.src;
