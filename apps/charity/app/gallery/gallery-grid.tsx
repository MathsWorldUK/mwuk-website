'use client';

import {useCallback, useEffect, useState} from 'react';
import Image from 'next/image';
import type {GalleryImage} from './gallery-constants';

interface GalleryGridProps {
  images: GalleryImage[];
  title: string;
}

function LightboxButton({
  className,
  label,
  onClick,
  children,
}: {
  className: string;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type={'button'}
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      className={`absolute inline-flex size-11 items-center justify-center rounded-full bg-white/90 text-2xl font-bold text-neutral-800 transition hover:scale-105 hover:bg-white focus-visible:scale-105 focus-visible:bg-white max-md:size-10 max-md:text-xl ${className}`}>
      {children}
    </button>
  );
}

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
    return <p className="mt-6 text-neutral-500">No photos available yet for this gallery.</p>;
  }

  const selectedImage = activeIndex === null ? null : (images[activeIndex] ?? null);

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4 max-md:grid-cols-[repeat(auto-fill,minmax(130px,1fr))]">
        {images.map((image, index) => (
          <button
            key={image.src}
            type={'button'}
            className="relative block aspect-square w-full overflow-hidden rounded-lg transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:-translate-y-0.5 focus-visible:shadow-xl"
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
          className="fixed inset-0 z-1200 flex items-center justify-center bg-neutral-950/90 p-5"
          role={'dialog'}
          aria-modal={'true'}
          aria-label={`${title} image preview`}
          onClick={closeLightbox}>
          <LightboxButton className="top-4 right-4" label={'Close preview'} onClick={closeLightbox}>
            ×
          </LightboxButton>

          <LightboxButton
            className="top-1/2 left-[max(0.4rem,calc(50%-580px))] -translate-y-1/2 max-md:left-2"
            label={'Previous image'}
            onClick={showPrevious}>
            {'<'}
          </LightboxButton>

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

          <LightboxButton
            className="top-1/2 right-[max(0.4rem,calc(50%-580px))] -translate-y-1/2 max-md:right-2"
            label={'Next image'}
            onClick={showNext}>
            {'>'}
          </LightboxButton>

          <div
            className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 text-base text-white max-sm:bottom-3 max-sm:flex-col max-sm:items-start"
            onClick={(event) => event.stopPropagation()}>
            <span>{selectedImage.alt}</span>
            <span className="rounded-full bg-black/45 px-2.5 py-1.5 whitespace-nowrap">
              {activeIndex !== null ? activeIndex + 1 : 0} / {images.length}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
