'use client';

import {useState} from 'react';
import {markdown} from '@repo/data/utilities';
import {DatoExhibit} from '@repo/data/interfaces';
import S1Icon from '../icons/s1.svg';
import S2Icon from '../icons/s2.svg';
import S3Icon from '../icons/s3.svg';

function Task(props: {icon: React.ReactNode; className: string; children: React.ReactNode}) {
  return (
    <div className={`relative mb-0.5 py-2.5 pr-3 pl-10 ${props.className}`}>
      <span className="absolute top-2.5 left-2.5 flex">{props.icon}</span>
      {props.children}
    </div>
  );
}

function TabBody({exhibit, tab}: {exhibit: DatoExhibit; tab: number}) {
  switch (tab) {
    case 0:
      return (
        <div>
          <div className="my-6 overflow-hidden rounded-xl">
            <Task icon={<S1Icon />} className="bg-p4/25">
              {exhibit.taskEasy}
            </Task>
            <Task icon={<S2Icon />} className="bg-p3/25">
              {exhibit.taskIntermediate}
            </Task>
            <Task icon={<S3Icon />} className="bg-p2/25">
              {exhibit.taskAdvanced}
            </Task>
          </div>
          <div className={'md'} dangerouslySetInnerHTML={{__html: markdown(exhibit.description)}} />
        </div>
      );
    case 1:
      return (
        <div className={'md'} dangerouslySetInnerHTML={{__html: markdown(exhibit.applications)}} />
      );
    case 2:
      const html = markdown(exhibit.history + '\n\n' + exhibit.people);
      return <div className={'md'} dangerouslySetInnerHTML={{__html: html}} />;
    case 3:
      return (
        <div className={'md'} dangerouslySetInnerHTML={{__html: markdown(exhibit.mathsAtHome)}} />
      );
  }
}

const tabs = ['Description', 'Applications', 'History', 'At Home'];

export default function ExhibitTabs({exhibit}: {exhibit: DatoExhibit}) {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <div>
      <div className="-mt-2 mb-5 flex gap-4 overflow-x-auto overscroll-x-contain bg-linear-to-r from-black/20 to-black/20 bg-size-[100%_3px] bg-bottom bg-no-repeat bg-local [scrollbar-width:none]">
        {tabs.map((tab, i) => (
          <button
            key={i}
            className={`shrink-0 border-b-3 px-0.5 py-2 font-bold whitespace-nowrap transition ${
              activeTab === i
                ? 'border-p2 text-p2'
                : 'border-transparent text-neutral-400 hover:text-neutral-700 focus:text-neutral-700'
            }`}
            onClick={(e) => {
              setActiveTab(i);
              e.currentTarget.scrollIntoView({
                block: 'nearest',
                inline: 'nearest',
                behavior: 'smooth',
              });
            }}>
            {tab}
          </button>
        ))}
      </div>
      <TabBody exhibit={exhibit} tab={activeTab} />
    </div>
  );
}
