'use client';

import {useState} from 'react';
import Image from 'next/image';
import type {DatoTrustee} from '@repo/data/interfaces';

interface StaffListProps {
  people: DatoTrustee[];
}

function StaffCard({person, onClick}: {person: DatoTrustee; onClick: () => void}) {
  return (
    <button
      className="w-50 rounded-xl p-4 text-center transition hover:bg-p1/20 focus:bg-p1/20"
      onClick={onClick}>
      <Image
        src={person.picture?.url || ''}
        alt={person.picture?.alt || person.name}
        width={168}
        height={168}
        className="block size-42 rounded-full object-cover"
      />
      <h3 className="mt-2 mb-1 text-lg leading-tight">{person.name}</h3>
      <p className="m-0 text-sm text-neutral-500">{person.role}</p>
    </button>
  );
}

export default function StaffGrid({people}: StaffListProps) {
  const [selected, setSelected] = useState<DatoTrustee | null>(null);
  const close = () => setSelected(null);

  return (
    <>
      <div className={'row items-start gap-0'}>
        {people.map((person) => (
          <StaffCard key={person.name} person={person} onClick={() => setSelected(person)} />
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-1000 flex animate-fade-in items-center justify-center bg-black/75 p-4"
          onClick={close}>
          <div
            className="relative max-h-[90vh] w-full max-w-175 animate-slide-up overflow-y-auto rounded-lg bg-white p-8 max-sm:p-6"
            onClick={(e) => e.stopPropagation()}>
            <button
              className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full text-3xl text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700"
              onClick={close}
              aria-label="Close">
              ×
            </button>
            <div className="mb-8 flex items-center gap-6 max-sm:flex-col max-sm:text-center">
              <div className="size-30 shrink-0">
                {selected.picture ? (
                  <Image
                    src={selected.picture.url}
                    alt={selected.picture.alt || selected.name}
                    width={120}
                    height={120}
                  />
                ) : (
                  selected.name.charAt(0)
                )}
              </div>
              <div>
                <h2 className="mt-0 mb-2">{selected.name}</h2>
                <p className="m-0 text-base text-neutral-500">{selected.role}</p>
              </div>
            </div>
            <div
              className="[&_h3]:mt-6 [&_h3]:mb-4 [&_p]:my-4 [&_ul]:my-4 [&_ul]:ml-6"
              dangerouslySetInnerHTML={{__html: selected.bio}}
            />
          </div>
        </div>
      )}
    </>
  );
}
