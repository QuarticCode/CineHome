import { z } from "zod";

export const SettingSchema = z.object({
  path: z.string(),
});

export type TSetting = z.infer<typeof SettingSchema>;
