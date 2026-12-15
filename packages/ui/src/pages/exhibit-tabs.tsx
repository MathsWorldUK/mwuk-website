'use client';

import {useState} from 'react';
import {markdown} from '@repo/data/utilities';
import {DatoExhibit} from '@repo/data/interfaces';
import S1Icon from '../icons/s1.svg';
import S2Icon from '../icons/s2.svg';
import S3Icon from '../icons/s3.svg';

function TabBody({exhibit, tab}: {exhibit: DatoExhibit; tab: number}) {
  switch (tab) {
    case 0:
      return (
        <div>
          <div className="md mt-6 mb-6">
            <div
              className={
                'relative mb-0.5 py-2.5 pr-3 pl-[42px] [&_svg]:absolute [&_svg]:top-2.5 [&_svg]:left-2.5 rounded-t-xl bg-p4/25'
              }>
              <S1Icon /> {exhibit.taskEasy}
            </div>
            <div
              className={
                'relative mb-0.5 py-2.5 pr-3 pl-[42px] [&_svg]:absolute [&_svg]:top-2.5 [&_svg]:left-2.5 bg-p3/25'
              }>
              <S2Icon /> {exhibit.taskIntermediate}
            </div>
            <div
              className={
                'relative mb-0.5 py-2.5 pr-3 pl-[42px] [&_svg]:absolute [&_svg]:top-2.5 [&_svg]:left-2.5 rounded-b-xl bg-p2/25'
              }>
              <S3Icon /> {exhibit.taskAdvanced}
            </div>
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
      <div className="-mt-2 mb-5 flex gap-4 overflow-x-auto overscroll-x-contain [background:linear-gradient(rgba(0,0,0,0.2),rgba(0,0,0,0.2))_left_bottom/100%_3px_no-repeat_local] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map((tab, i) => (
          <button
            key={i}
            className={
              'shrink-0 border-b-[3px] border-transparent px-0.5 py-2 font-bold whitespace-nowrap transition-[color,border-color] duration-200 ' +
              (activeTab === i
                ? 'border-b-p2 text-p2'
                : 'text-[#999] hover:text-[#333] focus:text-[#333]')
            }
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
