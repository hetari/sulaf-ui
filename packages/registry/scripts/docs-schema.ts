import { z } from "zod";

/** `meta.docs` in item.ts: what the docs pages and agent files are generated from. */
export const docsSchema = z
  .object({
    anatomy: z.string().optional(),
    dataAttributes: z
      .array(z.object({ part: z.string(), name: z.string(), values: z.string() }))
      .optional(),
    a11y: z
      .object({
        pattern: z.string().url(),
        keys: z.array(z.object({ key: z.string(), description: z.string() })),
      })
      .optional(),
  })
  .strict();

export type ItemDocs = z.infer<typeof docsSchema>;
