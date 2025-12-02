import { z } from "zod";

export const VideoSchema = z.object({
  name: z.string(),
  path: z.string(),
  setting_id: z.number(),
  thumbnail: z.string(),
});

export type TVideo = z.infer<typeof VideoSchema>;
