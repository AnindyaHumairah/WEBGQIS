import { z } from 'zod';

import { PEMBANGKIT_PLANNING_STATUS_VALUES, PEMBANGKIT_SYMBOL_VALUES } from '@/configs/pembangkit.config';

const optionalText = (max: number) => z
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

export const pembangkitInputSchema = z.object({
  nama: z.string().trim().min(2, 'Nama minimal 2 karakter').max(150, 'Nama maksimal 150 karakter'),
  kodeAset: optionalText(60),
  jenisId: z.number().int().positive('Jenis pembangkit wajib dipilih'),
  kabupatenKotaId: z.number().int().positive('Kabupaten/kota wajib dipilih'),
  keteranganLokasi: optionalText(5000),
  latitude: z.number().min(-90, 'Latitude harus berada di antara -90 dan 90').max(90, 'Latitude harus berada di antara -90 dan 90'),
  longitude: z.number().min(-180, 'Longitude harus berada di antara -180 dan 180').max(180, 'Longitude harus berada di antara -180 dan 180'),
  operator: z.string().trim().min(2, 'Pemilik/operator wajib diisi').max(150, 'Pemilik/operator maksimal 150 karakter'),
  kelompokSimbol: z.enum(PEMBANGKIT_SYMBOL_VALUES),
  teganganId: z.number().int().positive().optional().nullable(),
  kapasitasTerpasang: z.number().min(0, 'Kapasitas tidak boleh negatif').max(99999999.99),
  tahunOperasi: z.number().int().min(1800).max(2200).optional().nullable(),
  kapasitasRencana: z.number().min(0).max(99999999.99).optional().nullable(),
  targetCod: z.number().int().min(1900).max(2200).optional().nullable(),
  progressPembangunan: z.number().int().min(0).max(100).optional().nullable(),
  statusRencana: z.enum(PEMBANGKIT_PLANNING_STATUS_VALUES).optional().nullable(),
  statusId: z.number().int().positive('Status wajib dipilih'),
  sumberData: z.object({
    namaSumber: z.string().trim().min(2, 'Nama sumber data wajib diisi').max(200, 'Nama sumber maksimal 200 karakter'),
    tanggalData: dateOnly,
  }),
});

export type PembangkitInput = z.infer<typeof pembangkitInputSchema>;
