import { z } from 'zod';

import { PEMBANGKIT_SYMBOL_VALUES } from '@/configs/pembangkit.config';

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .nullable()
    .transform((value) => value || null);

export const pembangkitInputSchema = z.object({
  nama: z.string().trim().min(2, 'Nama minimal 2 karakter').max(150, 'Nama maksimal 150 karakter'),
  kelompokSimbol: z.enum(PEMBANGKIT_SYMBOL_VALUES),
  kapasitasTerpasang: z
    .number()
    .min(0, 'Daya mampu tidak boleh negatif')
    .max(99999999.99)
    .optional()
    .nullable()
    .transform((value) => value ?? null),
  keterangan: optionalText(5000),
  operator: optionalText(150),
  latitude: z
    .number()
    .min(-90, 'Latitude harus berada di antara -90 dan 90')
    .max(90, 'Latitude harus berada di antara -90 dan 90'),
  longitude: z
    .number()
    .min(-180, 'Longitude harus berada di antara -180 dan 180')
    .max(180, 'Longitude harus berada di antara -180 dan 180'),
});

export type PembangkitInput = z.infer<typeof pembangkitInputSchema>;
