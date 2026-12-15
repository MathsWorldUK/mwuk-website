/** Two-column layout with a sticky sidebar navigation on the left. */
export const SECTIONS = [
  'flex gap-8',
  '[&>nav]:sticky [&>nav]:top-8 [&>nav]:h-fit [&>nav]:w-[180px] [&>nav]:shrink-0 [&>nav]:text-[18px]',
  'max-[801px]:[&>nav]:w-[150px] max-[641px]:[&>nav]:hidden',
].join(' ');

/** A link or button in the sidebar navigation; add `active` for the current one. */
export const SECTIONS_LINK = [
  'mb-3 block w-full cursor-pointer rounded-md border-none bg-p1/10 px-[.8rem] py-2 text-left transition-[background] duration-200',
  'hover:bg-[color-mix(in_srgb,var(--p1),transparent)] focus:bg-[color-mix(in_srgb,var(--p1),transparent)]',
  '[&.active]:bg-p1 [&.active]:font-bold [&.active]:text-white',
].join(' ');

export const SECTIONS_BODY = 'grow [&>*:first-child]:mt-0';
