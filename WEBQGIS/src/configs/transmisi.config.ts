export const TRANSMISSION_TYPES = [
  {
    value: 'SUTET',
    label: 'SUTET',
    voltage: '275 kV',
    colorClass: 'bg-[#1976D2]',
    lineColor: '#1976D2',
  },
  {
    value: 'SUTT',
    label: 'SUTT',
    voltage: '150 kV',
    colorClass: 'bg-[#B22222]',
    lineColor: '#B22222',
  },
] as const;

export type TransmissionType = (typeof TRANSMISSION_TYPES)[number]['value'];

export function getTransmissionType(
  voltageName: string | null | undefined
): TransmissionType | null {
  return TRANSMISSION_TYPES.find((item) => item.voltage === voltageName)?.value ?? null;
}

export function getTransmissionStyle(type: TransmissionType) {
  return TRANSMISSION_TYPES.find((item) => item.value === type)!;
}
