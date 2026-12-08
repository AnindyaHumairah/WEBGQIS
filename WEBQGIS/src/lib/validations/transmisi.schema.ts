import { z } from 'zod';

const optionalText = (max: number) => z.string().trim().max(max).optional().nullable().transform((value) => value || null);
const dateOnly = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Tanggal sumber data tidak valid').refine((value) => {
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}, 'Tanggal sumber data tidak valid');

export const transmisiInputSchema = z.object({
  namaAtauIdentitas: z.string().trim().min(2, 'Nama jalur minimal 2 karakter').max(180),
  kodeAset: optionalText(60),
  jenisJalur: z.enum(['SUTET', 'SUTT']),
  pembangkitAsalId: z.number().int().positive('Pembangkit asal wajib dipilih'),
  pembangkitTujuanId: z.number().int().positive('Pembangkit tujuan wajib dipilih'),
  titikAntara: z.array(z.object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
  })).max(500, 'Maksimal 500 titik jalur'),
  sumberData: z.object({
    namaSumber: z.string().trim().min(2, 'Nama sumber data wajib diisi').max(200),
    tanggalData: dateOnly,
  }),
}).refine((value) => value.pembangkitAsalId !== value.pembangkitTujuanId, {
  path: ['pembangkitTujuanId'],
  message: 'Pembangkit asal dan tujuan harus berbeda.',
});

export type TransmisiInput = z.infer<typeof transmisiInputSchema>;
