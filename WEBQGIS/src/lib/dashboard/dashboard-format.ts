export function formatDashboardAction(action: string) {
  const labels: Record<string, string> = {
    REGISTER: 'Mendaftarkan pengguna',
    LOGIN: 'Masuk ke sistem',
    LOGOUT: 'Keluar dari sistem',
    CREATE: 'Menambahkan data',
    UPDATE: 'Memperbarui data',
    DELETE: 'Menghapus data',
    RESET_PASSWORD: 'Mengatur ulang kata sandi',
    CHANGE_PASSWORD: 'Mengubah kata sandi',
    FORGOT_PASSWORD: 'Meminta reset kata sandi',
    EMAIL_VERIFIED: 'Memverifikasi email',
    CONFIG_UPDATE: 'Memperbarui konfigurasi sistem',
  };
  return labels[action] ?? action.toLowerCase().replaceAll('_', ' ');
}
