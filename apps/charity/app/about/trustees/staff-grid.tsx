'use client';

import {useState} from 'react';
import Image from 'next/image';
import type {DatoTrustee} from '@repo/data/interfaces';

interface StaffListProps {
  people: DatoTrustee[];
}

const ROLE = 'm-0 text-[0.9rem] text-[#666]';

export default function StaffGrid({people}: StaffListProps) {
  const [selectedStaff, setSelectedStaff] = useState<DatoTrustee | null>(null);

  return (
    <>
      <div className={'row items-start gap-0'}>
        {people.map((trustee) => (
          <button
            key={trustee.name}
            className="w-[200px] cursor-pointer rounded-xl p-4 text-center transition-[background] duration-200 hover:bg-[color-mix(in_srgb,var(--p1)_20%,transparent)] focus:bg-[color-mix(in_srgb,var(--p1)_20%,transparent)] [&_h3]:mt-2 [&_h3]:mb-1 [&_h3]:text-[1.1rem] [&_h3]:leading-[1.2] [&_img]:block [&_img]:size-[168px] [&_img]:rounded-[50%] [&_img]:object-cover"
            onClick={() => setSelectedStaff(trustee)}>
            <Image
              src={trustee.picture?.url || ''}
              alt={trustee.picture?.alt || trustee.name}
              width={100}
              height={100}
            />
            <h3>{trustee.name}</h3>
            <p className={ROLE}>{trustee.role}</p>
          </button>
        ))}
      </div>

      {selectedStaff && (
        <div
          className="fixed inset-0 z-1000 flex animate-fade-in items-center justify-center bg-[rgba(0,0,0,0.75)] p-4"
          onClick={() => setSelectedStaff(null)}>
          <div
            className="relative max-h-[90vh] w-full max-w-[700px] animate-slide-up overflow-y-auto rounded-lg bg-white p-8 max-[641px]:p-6"
            onClick={(e) => e.stopPropagation()}>
            <button
              className="absolute top-4 right-4 flex size-10 cursor-pointer items-center justify-center rounded-[50%] border-none bg-transparent p-2 text-[2rem] leading-none text-[#999] transition-all duration-200 hover:bg-[#f0f0f0] hover:text-[#333]"
              onClick={() => setSelectedStaff(null)}
              aria-label="Close">
              ×
            </button>
            <div className="mb-8 flex items-center gap-6 max-[641px]:flex-col max-[641px]:text-center [&_h2]:mt-0 [&_h2]:mb-2">
              <div className="size-[120px] shrink-0">
                {selectedStaff.picture ? (
                  <Image
                    src={selectedStaff.picture.url}
                    alt={selectedStaff.picture.alt || selectedStaff.name}
                    width={120}
                    height={120}
                  />
                ) : (
                  <div>{selectedStaff.name.charAt(0)}</div>
                )}
              </div>
              <div>
                <h2>{selectedStaff.name}</h2>
                <p className="m-0 text-[1rem] text-[#666]">{selectedStaff.role}</p>
              </div>
            </div>
            <div
              className="leading-[1.6] [&_h3]:mt-6 [&_h3]:mb-4 [&_p]:my-4 [&_ul]:mx-0 [&_ul]:my-4 [&_ul]:pl-6"
              dangerouslySetInnerHTML={{__html: selectedStaff.bio}}
            />
          </div>
        </div>
      )}
    </>
  );
}
