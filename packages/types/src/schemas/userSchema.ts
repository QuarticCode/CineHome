import { z } from "zod";

export const UserSchema = z.object({
  name: z.string(),
  phone_number: z.string(),
  password: z.string(),
  expired_date: z.date(),
  is_connected: z.string(),
});

export type TUser = z.infer<typeof UserSchema>;
