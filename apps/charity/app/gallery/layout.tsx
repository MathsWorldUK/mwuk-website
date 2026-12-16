import Image from 'next/image';
import {SidebarLayout} from '@repo/ui/sidebar';
import {SidebarNav} from '@repo/ui/sidebar-nav';
import {GALLERY_NAV_LINKS} from './gallery-constants';

export default function GalleryLayout({children}: {children: React.ReactNode}) {
  return (
    <div>
      <title>MathsWorld Gallery</title>
      <Image
        src={'/images/banners/bridge.jpg'}
        className={'hero'}
        alt={''}
        width={820}
        height={200}
      />
      <h1 className={'fill'}>Gallery</h1>

      <SidebarLayout nav={<SidebarNav links={GALLERY_NAV_LINKS} />}>{children}</SidebarLayout>
    </div>
  );
}
