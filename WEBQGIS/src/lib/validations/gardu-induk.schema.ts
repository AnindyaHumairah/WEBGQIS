import { z } from 'zod';

const optionalText = (max: number) => z
  .string()
  .trim()
  .max(max)
  .nullable()
  .optional();

const dateOnly = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Tanggal sumber data tidak valid')
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, 'Tanggal sumber data tidak valid');

export const garduIndukInputSchema = z.object({
  nama: z.string().trim().min(2, 'Nama minimal 2 karakter').max(150, 'Nama maksimal 150 karakter'),
  kodeAset: optionalText(60),
  up3: optionalText(120),
  kabupatenKotaId: z.number().int().positive('Kabupaten/kota wajib dipilih'),
  keteranganLokasi: optionalText(5000),
  latitude: z.number().min(-90, 'Latitude harus berada di antara -90 dan 90').max(90, 'Latitude harus berada di antara -90 dan 90'),
  longitude: z.number().min(-180, 'Longitude harus berada di antara -180 dan 180').max(180, 'Longitude harus berada di antara -180 dan 180'),
  teganganId: z.number().int().positive().optional().nullable(),
  kapasitas: z.number().min(0).max(99999999.99).optional().nullable(),
  bebanMw: z.number().min(0).max(99999999.99).optional().nullable(),
  jumlahTransformator: z.number().int().min(0).optional().nullable(),
  statusId: z.number().int().positive('Status wajib dipilih'),
  sumberData: z.object({
    namaSumber: z.string().trim().min(2, 'Nama sumber data wajib diisi').max(200, 'Nama sumber maksimal 200 karakter'),
    tanggalData: dateOnly,
  }).optional().nullable(),
});

export type GarduIndukInput = z.infer<typeof garduIndukInputSchema>;
