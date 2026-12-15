import Link from 'next/link';

/** Two-column layout with a sticky navigation sidebar, hidden on small screens. */
export function SidebarLayout({nav, children}: {nav: React.ReactNode; children: React.ReactNode}) {
  return (
    <div className="flex gap-8">
      <nav className="sticky top-8 h-fit w-45 shrink-0 text-lg max-md:w-37.5 max-sm:hidden">
        {nav}
      </nav>
      <div className="grow *:first:mt-0">{children}</div>
    </div>
  );
}

const itemClass = (active?: boolean) =>
  `mb-3 block w-full rounded-md px-3 py-2 text-left transition ${
    active ? 'bg-p1 font-bold text-white' : 'bg-p1/10 hover:bg-p1/50 focus:bg-p1/50'
  }`;

export function SidebarLink({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={itemClass(active)} aria-current={active ? 'page' : undefined}>
      {children}
    </Link>
  );
}

export function SidebarButton({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button className={itemClass(active)} onClick={onClick}>
      {children}
    </button>
  );
}
