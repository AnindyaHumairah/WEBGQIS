import Image from 'next/image';

type BrandMarkType = 'pln' | 'power-map';

const brandAssets: Record<BrandMarkType, { src: string; alt: string }> = {
  pln: {
    src: '/images/pln-uid-aceh.png',
    alt: 'Logo PLN UID Aceh',
  },
  'power-map': {
    src: '/images/aceh-power-map-logo.png',
    alt: 'Logo Aceh Power Map',
  },
};

export function BrandMark({
  type,
  size = 40,
  className,
  priority = false,
}: {
  type: BrandMarkType;
  size?: number;
  className?: string;
  priority?: boolean;
}) {
  const asset = brandAssets[type];

  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={size}
      height={size}
      priority={priority}
      className={`inline-block shrink-0 object-contain ${className ?? ''}`}
    />
  );
}
