import { z } from 'zod';

export const systemSettingsInputSchema = z.object({
  appName: z.string().trim().min(2, 'Nama aplikasi minimal 2 karakter').max(100, 'Nama aplikasi maksimal 100 karakter'),
  appDescription: z.string().trim().min(2, 'Deskripsi minimal 2 karakter').max(500, 'Deskripsi maksimal 500 karakter'),
  mapCenterLat: z.number().min(-90, 'Latitude harus antara -90 dan 90').max(90, 'Latitude harus antara -90 dan 90'),
  mapCenterLng: z.number().min(-180, 'Longitude harus antara -180 dan 180').max(180, 'Longitude harus antara -180 dan 180'),
  mapDefaultZoom: z.number().int().min(1, 'Zoom minimal 1').max(18, 'Zoom maksimal 18'),
  maintenanceMode: z.boolean(),
});

export type SystemSettingsInput = z.infer<typeof systemSettingsInputSchema>;
