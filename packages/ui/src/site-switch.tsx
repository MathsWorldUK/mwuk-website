import Image from 'next/image';

const SWITCH = [
  'flex justify-center whitespace-nowrap bg-black text-[14px] font-semibold text-white [font-stretch:95%]',
  '[&_a]:mx-0.5 [&_a]:block [&_a]:h-8 [&_a]:px-1.5 [&_a]:leading-8 [&_a]:transition-[background] [&_a]:duration-200',
  '[&_a:hover]:bg-[rgba(255,255,255,0.25)] [&_a:focus]:bg-[rgba(255,255,255,0.25)]',
  '[&_img]:float-left [&_img]:mr-1 [&_img]:block',
  'max-[591px]:text-[10px] max-[591px]:[&_span]:hidden',
  'max-[591px]:[&_a]:h-[42px] max-[591px]:[&_a]:w-16 max-[591px]:[&_a]:p-0 max-[591px]:[&_a]:text-center max-[591px]:[&_a]:leading-[14px]',
  'max-[591px]:[&_img]:float-none max-[591px]:[&_img]:mx-auto max-[591px]:[&_img]:my-0 max-[591px]:[&_img]:size-[26px]',
].join(' ');

export function SiteSwitch() {
  return (
    <header className={SWITCH}>
      <a href={'https://mathsworld.com'}>
        <Image src={'/images/switcher/london.svg'} alt={''} width={32} height={32} />
        <span>MathsWorld </span>London
      </a>
      <a href={'https://mathscity.co.uk'}>
        <Image src={'/images/switcher/leeds.png'} alt={''} width={32} height={32} />
        <span>MathsCity </span>Leeds
      </a>
      <a href={'https://www.cityofmaths.co.uk'}>
        <Image src={'/images/switcher/city.svg'} alt={''} width={32} height={32} />
        City of Maths
      </a>
      <a href={'https://about.mathsworld.com'}>
        <Image src={'/images/switcher/charity.svg'} alt={''} width={32} height={32} />
        Charity
      </a>
    </header>
  );
}
