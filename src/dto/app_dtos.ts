import { z } from 'zod';

export const LifeStyleSchema = z.object({
  drinking: z.string().nullable(),
  smoking: z.string().nullable(),
  workout: z.string().nullable(),
  pets: z.string().nullable(),
  social_media: z.string().nullable(),
});

export const PersonSchema = z.object({
  name: z.string(),
  age: z.number(),
  job: z.string().nullable(),
  height: z.string().nullable(),
  zodiac: z.string(),
  gender: z.string(),
  interests: z.array(z.string()),
});

export const GirlSchema = PersonSchema.extend({
  city: z.string().nullable(),
  about: z.string().nullable(),
  looking_for: z.string(),
  distance: z.string().nullable(),
  lifestyle: LifeStyleSchema,
  fuck_probability: z.number().nullable(),
  music_athem: z.string().nullable(),
  more_facts: z.union([z.string(), z.array(z.string())]).nullable(),
});

// Infer your TypeScript types directly from the schemas
export type LifeStyle = z.infer<typeof LifeStyleSchema>;
export type Person = z.infer<typeof PersonSchema>;
export type Girl = z.infer<typeof GirlSchema>;
