import { z } from 'zod';

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .nullable()
    .transform((value) => value || null);
const dateOnly = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Tanggal sumber data tidak valid')
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, 'Tanggal sumber data tidak valid');

export const transmisiInputSchema = z
  .object({
    namaAtauIdentitas: z.string().trim().min(2, 'Nama jalur minimal 2 karakter').max(180),
    kodeAset: optionalText(60),
    jenisJalur: z.enum(['SUTET', 'SUTT']),
    giAsalId: z.number().int().positive('Gardu Induk asal wajib dipilih'),
    giTujuanId: z.number().int().positive('Gardu Induk tujuan wajib dipilih'),
    titikAntara: z
      .array(
        z.object({
          lat: z.number().min(-90).max(90),
          lng: z.number().min(-180).max(180),
        })
      )
      .max(20, 'Maksimal 20 waypoint manual'),
    ruteKoordinat: z
      .array(
        z.tuple([z.number().finite().min(-180).max(180), z.number().finite().min(-90).max(90)])
      )
      .min(2, 'Geometri jalur minimal memiliki dua koordinat')
      .max(10000, 'Geometri rute terlalu panjang'),
    sumberRute: z.enum(['STRAIGHT', 'GEOGRAPHIC', 'OSRM']),
    sumberData: z.object({
      namaSumber: z.string().trim().min(2, 'Nama sumber data wajib diisi').max(200),
      tanggalData: dateOnly,
    }),
  })
  .refine((value) => value.giAsalId !== value.giTujuanId, {
    path: ['giTujuanId'],
    message: 'Gardu Induk asal dan tujuan harus berbeda.',
  })
  .refine((value) => value.sumberRute !== 'OSRM' || value.ruteKoordinat.length >= 3, {
    path: ['ruteKoordinat'],
    message: 'Rute OSRM harus memiliki setidaknya satu titik jalan perantara.',
  })
  .refine((value) => value.sumberRute !== 'GEOGRAPHIC' || value.ruteKoordinat.length >= 2, {
    path: ['ruteKoordinat'],
    message: 'Rute geografis harus memiliki setidaknya dua koordinat.',
  });

export type TransmisiInput = z.infer<typeof transmisiInputSchema>;
