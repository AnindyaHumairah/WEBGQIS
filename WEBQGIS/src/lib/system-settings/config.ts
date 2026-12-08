export const DEFAULT_SYSTEM_SETTINGS = {
  appName: 'ACEH POWER MAP',
  appDescription: 'Sistem Informasi Geografis Infrastruktur Kelistrikan PT PLN (Persero) UID Aceh',
  mapCenterLat: 4.695135,
  mapCenterLng: 96.749399,
  mapDefaultZoom: 8,
  maintenanceMode: false,
} as const;

export type SystemSettings = {
  appName: string;
  appDescription: string;
  mapCenterLat: number;
  mapCenterLng: number;
  mapDefaultZoom: number;
  maintenanceMode: boolean;
};

export type PublicSystemSettings = Pick<SystemSettings, 'appName' | 'appDescription' | 'mapCenterLat' | 'mapCenterLng' | 'mapDefaultZoom'>;

export const SYSTEM_SETTING_KEYS = {
  appName: { key: 'app_nama', group: 'identitas' },
  appDescription: { key: 'app_deskripsi', group: 'identitas' },
  mapCenterLat: { key: 'peta_pusat_lat', group: 'peta' },
  mapCenterLng: { key: 'peta_pusat_lng', group: 'peta' },
  mapDefaultZoom: { key: 'peta_zoom_awal', group: 'peta' },
  maintenanceMode: { key: 'mode_pemeliharaan', group: 'pemeliharaan' },
} as const;
