import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      draft: z.boolean().optional(),
      hideOnHomePage: z.boolean().optional(),
      // Links this post to its translation(s) in other /blog/<lang>/ folders.
      // Give both language versions of the same article the same translationId
      // so the language switcher can jump straight to the equivalent post
      // instead of falling back to the journal index.
      translationId: z.string().optional(),
      date: z
        .string()
        .or(z.date())
        .transform((val) =>
          new Date(val).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          }),
        ),
      tags: z.array(z.string()).optional(),
      // image or image url
      cover: image().or(z.string()),
    }),
});

// A text that is either the same everywhere, or written once per language.
const localized = z.union([z.string(), z.object({ fr: z.string(), en: z.string() })]);

const films = defineCollection({
  schema: ({ image }) =>
    z.object({
      title: localized,
      description: localized.optional(),
      draft: z.boolean().optional(),
      hideOnHomePage: z.boolean().optional(),
      featured: z.boolean().optional(),

      date: z
        .string()
        .or(z.date())
        .transform((val) =>
          new Date(val).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          }),
        ),

      tags: z.array(z.string()).optional(),

      cover: image().or(z.string()),

      // Legacy single-file field. Keep it for existing entries; new films should use videoWebUrl.
      videoUrl: z.string().optional(),

      // Default stream-friendly encode. This is the only file loaded automatically.
      videoWebUrl: z.string().optional(),

      // Optional camera-quality HEVC master. Never preloaded: visitors must explicitly opt in.
      videoOriginalUrl: z.string().optional(),
      originalBitrateMbps: z.number().positive().optional(),
      originalCodec: z.string().optional(),

      // Format d'affichage de la vidéo
      videoFormat: z.enum(["auto", "landscape", "portrait", "square"]).default("landscape"),

      duration: z.string().optional(),
      location: localized.optional(),
      gear: z.string().optional(),
    }).superRefine((data, ctx) => {
      if (!data.videoWebUrl && !data.videoUrl) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["videoWebUrl"],
          message: "A film needs videoWebUrl (or the legacy videoUrl field).",
        });
      }
    }),
});

const photos = defineCollection({
  schema: ({ image }) =>
    z.object({
      title: localized,
      description: localized.optional(),
      draft: z.boolean().optional(),
      hideOnHomePage: z.boolean().optional(),
      featured: z.boolean().optional(),
      date: z
        .string()
        .or(z.date())
        .transform((val) =>
          new Date(val).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          }),
        ),
      tags: z.array(z.string()).optional(),
      // Full-resolution image. Remote R2 URLs are served as-is and are only loaded
      // when the visitor explicitly opens the photo/detail page.
      image: image().or(z.string()),

      // Optional lightweight preview used by gallery cards/homepage. For large R2
      // originals, point this at a pre-generated WebP/AVIF thumbnail.
      thumbnail: image().or(z.string()).optional(),

      location: localized.optional(),

      // Width / height, for pictures hosted outside the repo.
      ratio: z.number().positive().optional(),

      // Hides the date. It is then only used to order the wall.
      undated: z.boolean().optional(),
    }).superRefine((data, ctx) => {
      if (typeof data.image === "string" && !data.ratio) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["ratio"],
          message: "A picture given as a URL needs its ratio (width / height), e.g. 0.5625 for a vertical 9:16.",
        });
      }
    }),
});

// Same fields as a photo: a picture (file next to the .mdx, or URL), a title, a date.
const paintings = photos;

export const collections = { blog, films, photos, paintings };
