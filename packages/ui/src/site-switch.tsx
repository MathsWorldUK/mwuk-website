import Image from 'next/image';

interface SwitchLinkProps {
  href: string;
  icon: string;
  /** Shown only on wider screens. */
  prefix?: string;
  name: string;
}

function SwitchLink({href, icon, prefix, name}: SwitchLinkProps) {
  return (
    <a
      href={href}
      className="mx-0.5 block h-8 px-1.5 leading-8 transition hover:bg-white/25 focus:bg-white/25 max-sm:h-10.5 max-sm:w-16 max-sm:px-0 max-sm:text-center max-sm:leading-3.5">
      <Image
        src={icon}
        alt={''}
        width={32}
        height={32}
        className="float-left mr-1 block max-sm:float-none max-sm:mx-auto max-sm:size-6.5"
      />
      {prefix && <span className="max-sm:hidden">{prefix} </span>}
      {name}
    </a>
  );
}

export function SiteSwitch() {
  return (
    <header className="flex justify-center bg-black text-sm font-semibold whitespace-nowrap text-white max-sm:text-[10px]">
      <SwitchLink
        href={'https://mathsworld.com'}
        icon={'/images/switcher/london.svg'}
        prefix={'MathsWorld'}
        name={'London'}
      />
      <SwitchLink
        href={'https://mathscity.co.uk'}
        icon={'/images/switcher/leeds.png'}
        prefix={'MathsCity'}
        name={'Leeds'}
      />
      <SwitchLink
        href={'https://www.cityofmaths.co.uk'}
        icon={'/images/switcher/city.svg'}
        name={'City of Maths'}
      />
      <SwitchLink
        href={'https://about.mathsworld.com'}
        icon={'/images/switcher/charity.svg'}
        name={'Charity'}
      />
    </header>
  );
}
