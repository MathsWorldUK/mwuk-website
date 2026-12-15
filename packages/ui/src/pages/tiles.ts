/** Shared Tailwind classes for the event and exhibit pages. */

const PLACEHOLDER = 'bg-[#aaa] bg-[linear-gradient(to_bottom_right,#445,#001)] bg-center';

export const CARD =
  'w-[250px] cursor-pointer rounded-lg bg-white text-inherit no-underline shadow-[0_2px_8px_rgba(0,0,0,0.1)] transition-[translate,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_4px_16px_rgba(0,0,0,0.2)]';

export const CARD_IMAGE = `relative h-[180px] overflow-hidden rounded-t-lg ${PLACEHOLDER} bg-cover`;

export const CARD_CONTENT = 'px-4 py-2.5 [&_h2]:m-0 [&_h2]:text-[1.2rem] [&_h2]:text-[#333]';

export const CARD_META = 'mt-[.2rem] mb-0 text-[0.9rem] text-[#666]';

export const BACK_LINK =
  'mx-auto mt-8 -mb-11 block w-fit rounded-[20px] px-3 py-0.5 text-[1.2rem] opacity-60 transition-[opacity,background] duration-200 hover:bg-[rgba(0,0,0,0.15)] hover:opacity-100 focus:bg-[rgba(0,0,0,0.15)] focus:opacity-100 [&_svg]:mr-[3px] [&_svg]:mb-[-5px]';

export const PROPERTIES =
  'mb-4 border-b-2 border-[rgba(0,0,0,0.20)] pb-2 [&_svg]:mr-1.5 [&_svg]:mb-[-4px] [&>div]:mt-0 [&>div]:mb-2';

export const BUTTON =
  'block w-fit rounded-[20px] bg-p1 px-[18px] py-[7px] font-bold text-white transition-[background] duration-200 hover:bg-[color-mix(in_srgb,var(--p1)_60%,black)] focus:bg-[color-mix(in_srgb,var(--p1)_60%,black)] [&_svg]:mr-1 [&_svg]:mb-[-5px] [&_svg]:fill-white';

export const LEFT_THUMB = `sticky top-5 rounded-xl ${PLACEHOLDER}`;
