import { Icon } from '@iconify/react';
import Link from 'next/link';

import { BrandMark } from '@/components/brand/BrandMark';
import { appConfig } from '@/configs/app.config';

export default function AppFooter() {
  return (
    <footer>
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark type="pln" size={72} />
              <BrandMark type="power-map" size={72} />
            </div>
            <div className="mt-4">
              <h1 className="text-xl font-bold lg:text-2xl">Follow us on</h1>
              <div className="flex items-center gap-2">
                {Object.entries(appConfig.social_media).map(([key, value]) => (
                  <Link href={value.url} key={key}>
                    <Icon icon={value.icon} width={24} height={24} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
