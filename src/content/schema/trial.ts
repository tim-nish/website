import { z } from "zod";
import { dateSchema, slugSchema, summarySchema } from "./common";

// A trial report that belongs to a project; its page lives under the project's
// address at /projects/<project>/trials/<slug>/.
export const trialFrontmatterSchema = z.object({
  slug: slugSchema,
  title: z.string().min(1),
  // The slug of an existing `project` record (resolved at load).
  project: slugSchema,
  date: dateSchema,
  summary: summarySchema,
  updated: dateSchema.optional(),
  // The word before the date on the page; "Trial report" when absent.
  label: z.string().min(1).optional(),
});

export type TrialFrontmatter = z.infer<typeof trialFrontmatterSchema>;
