'use client';

import {useCallback, useEffect, useState} from 'react';
import Image from 'next/image';
import type {GalleryImage} from './gallery-constants';

interface GalleryGridProps {
  images: GalleryImage[];
  title: string;
}

const LIGHTBOX_BUTTON =
  'absolute inline-flex size-[2.8rem] items-center justify-center rounded-[50%] bg-[rgba(255,255,255,0.9)] text-[1.5rem] font-bold text-[#222] transition-[background,translate,scale] duration-200 hover:bg-white hover:scale-106 focus-visible:bg-white focus-visible:scale-106 max-[841px]:size-[2.4rem] max-[841px]:text-[1.2rem]';

const wrapIndex = (index: number, length: number) => ((index % length) + length) % length;

export function GalleryGrid({images, title}: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || images.length === 0) return current;
      return wrapIndex(current - 1, images.length);
    });
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || images.length === 0) return current;
      return wrapIndex(current + 1, images.length);
    });
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevious();
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, closeLightbox, showNext, showPrevious]);

  if (images.length === 0) {
    return <p className="mt-6 text-[#666]">No photos available yet for this gallery.</p>;
  }

  const selectedImage = activeIndex === null ? null : (images[activeIndex] ?? null);

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4 max-[841px]:grid-cols-[repeat(auto-fill,minmax(130px,1fr))]">
        {images.map((image, index) => (
          <button
            key={image.src}
            type={'button'}
            className="relative block aspect-square w-full overflow-hidden rounded-lg transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.28)] focus-visible:-translate-y-0.5 focus-visible:shadow-[0_8px_20px_rgba(0,0,0,0.28)]"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open ${title} image ${index + 1} of ${images.length}`}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes={'(max-width: 640px) 46vw, (max-width: 900px) 30vw, 180px'}
            />
          </button>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-1200 flex items-center justify-center bg-[rgba(10,10,10,0.9)] p-5"
          role={'dialog'}
          aria-modal={'true'}
          aria-label={`${title} image preview`}
          onClick={closeLightbox}>
          <button
            type={'button'}
            className={`${LIGHTBOX_BUTTON} top-4 right-4`}
            onClick={(event) => {
              event.stopPropagation();
              closeLightbox();
            }}
            aria-label={'Close preview'}>
            ×
          </button>

          <button
            type={'button'}
            className={`${LIGHTBOX_BUTTON} top-1/2 left-[max(0.4rem,calc(50%-580px))] -translate-y-1/2 max-[841px]:left-2`}
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label={'Previous image'}>
            {'<'}
          </button>

          <div
            className="relative h-[min(80vh,720px)] w-[min(94vw,1024px)]"
            onClick={(event) => event.stopPropagation()}>
            <Image
              src={selectedImage.src}
              alt={selectedImage.alt}
              fill
              priority
              className="object-contain"
              sizes={'95vw'}
            />
          </div>

          <button
            type={'button'}
            className={`${LIGHTBOX_BUTTON} top-1/2 right-[max(0.4rem,calc(50%-580px))] -translate-y-1/2 max-[841px]:right-2`}
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label={'Next image'}>
            {'>'}
          </button>

          <div
            className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 text-[0.95rem] text-white max-[561px]:bottom-3 max-[561px]:flex-col max-[561px]:items-start"
            onClick={(event) => event.stopPropagation()}>
            <span>{selectedImage.alt}</span>
            <span className="rounded-[999px] bg-[rgba(0,0,0,0.45)] px-[0.6rem] py-[0.35rem] whitespace-nowrap">
              {activeIndex !== null ? activeIndex + 1 : 0} / {images.length}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
