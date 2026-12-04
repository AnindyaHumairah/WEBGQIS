import { z } from 'zod';

export const roleNameEnum = z.enum(['ADMIN', 'PETUGAS', 'VIEWER']);
export type UserRole = z.infer<typeof roleNameEnum>;

export const authUserSchema = z.object({
  id: z.number(),
  nama: z.string(),
  email: z.string().email(),
  role: roleNameEnum,
  aktif: z.boolean(),
  wajibGantiSandi: z.boolean().optional(),
});

export type AuthUser = z.infer<typeof authUserSchema>;
export type userSchema = AuthUser;

export interface AuthUserPayload {
  user: AuthUser;
}
