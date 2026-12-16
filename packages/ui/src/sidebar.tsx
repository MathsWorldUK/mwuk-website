import Link from 'next/link';

/**
 * On phones, the navigation is a row of pills that scrolls sideways above the content.
 * From `sm` up, it becomes a sticky sidebar next to the content.
 */
export function SidebarLayout({nav, children}: {nav: React.ReactNode; children: React.ReactNode}) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
      <nav className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:sticky sm:top-8 sm:mx-0 sm:block sm:h-fit sm:w-37.5 sm:shrink-0 sm:px-0 sm:text-lg md:w-45">
        {nav}
      </nav>
      <div className="min-w-0 grow *:first:mt-0">{children}</div>
    </div>
  );
}

const itemClass = (active?: boolean) =>
  `shrink-0 rounded-md px-3 py-2 whitespace-nowrap transition sm:mb-3 sm:block sm:w-full sm:text-left sm:whitespace-normal ${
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
