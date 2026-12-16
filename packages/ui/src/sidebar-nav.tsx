'use client';

import {usePathname} from 'next/navigation';
import {SidebarLink} from './sidebar';

export interface SidebarNavLink {
  href: string;
  label: string;
}

interface SidebarNavProps {
  links: SidebarNavLink[];
}

const normalizePath = (path: string) => {
  if (path.length > 1 && path.endsWith('/')) return path.slice(0, -1);
  return path;
};

export function SidebarNav({links}: SidebarNavProps) {
  const pathname = normalizePath(usePathname() ?? '/');

  return links.map((link) => (
    <SidebarLink key={link.href} href={link.href} active={pathname === normalizePath(link.href)}>
      {link.label}
    </SidebarLink>
  ));
}
