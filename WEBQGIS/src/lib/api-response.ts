import crypto from 'crypto';
import { NextResponse } from 'next/server';

export type ApiErrorCode =
  | 'TIDAK_TERAUTENTIKASI'
  | 'KREDENSIAL_SALAH'
  | 'AKUN_NONAKTIF'
  | 'AKUN_MENUNGGU_PERSETUJUAN'
  | 'TIDAK_BERHAK'
  | 'TIDAK_DITEMUKAN'
  | 'VALIDASI_GAGAL'
  | 'DUPLIKAT_TERDETEKSI'
  | 'EMAIL_SUDAH_TERDAFTAR'
  | 'EMAIL_BELUM_DIVERIFIKASI'
  | 'TOKEN_TIDAK_VALID'
  | 'TOKEN_KEDALUWARSA'
  | 'TERLALU_BANYAK_PERMINTAAN'
  | 'MODE_PEMELIHARAAN'
  | 'KESALAHAN_SERVER';

export interface FieldErrorItem {
  field: string;
  message: string;
}

export function apiSuccess<T>(data: T, message = 'Berhasil', status = 200) {
  return NextResponse.json(
    {
      status: 'ok',
      code: status,
      message,
      data,
      errors: null,
    },
    { status }
  );
}

export function apiError(params: {
  kode: ApiErrorCode;
  pesan: string;
  status: number;
  rincian?: FieldErrorItem[];
}) {
  const correlationId = crypto.randomUUID();
  const errors = params.rincian?.length ? params.rincian : null;

  return NextResponse.json(
    {
      status: 'error',
      code: params.status,
      message: params.pesan,
      data: null,
      errors,
      error: {
        kode: params.kode,
        pesan: params.pesan,
        rincian: params.rincian?.map((item) => ({
          field: item.field,
          kode: params.kode,
          pesan: item.message,
        })),
        id_korelasi: correlationId,
      },
    },
    { status: params.status }
  );
}
