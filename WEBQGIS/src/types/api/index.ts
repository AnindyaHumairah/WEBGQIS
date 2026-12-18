import { z } from 'zod';

export const roleNameEnum = z.enum(['ADMIN', 'PETUGAS']);
export type UserRole = z.infer<typeof roleNameEnum>;
export const accountStatusEnum = z.enum(['PENDING', 'AKTIF', 'NONAKTIF']);
export type AccountStatus = z.infer<typeof accountStatusEnum>;

export const authUserSchema = z.object({
  id: z.number(),
  nama: z.string(),
  email: z.string().email(),
  identitasLogin: z.string().nullable().optional(),
  role: roleNameEnum,
  aktif: z.boolean(),
  statusAkun: accountStatusEnum.optional(),
  wajibGantiSandi: z.boolean().optional(),
});

export type AuthUser = z.infer<typeof authUserSchema>;
export type userSchema = AuthUser;

export interface AuthUserPayload {
  user: AuthUser;
}
