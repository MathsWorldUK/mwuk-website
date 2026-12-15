'use client';
import Image from 'next/image';
import {useState} from 'react';

const ANIMALS = [
  'badger',
  'bald-eagle',
  'bear',
  'butterfly',
  'camel',
  'cat',
  'cockerel',
  'cow',
  'crab',
  'dog',
  'duck',
  'elephant',
  'kingfisher',
  'koala',
  'lion',
  'meerkat',
  'monkey',
  'octopus',
  'owl',
  'panda',
  'penguin',
  'pig',
  'pocupine',
  'rabbit',
  'red-fox',
  'rhinoceros',
  'shark',
  'sloth',
  'snake',
  'spider',
  'squirrel',
  'turtle',
  'whale',
  'zebra',
];

function toTitleCase(str: string) {
  return str.replace('-', ' ').replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.substring(1));
}

export default function Events() {
  const [checkedAnimals, setCheckedAnimals] = useState<Set<string>>(new Set());

  const toggleAnimal = (animal: string) => {
    setCheckedAnimals((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(animal)) {
        newSet.delete(animal);
      } else {
        newSet.add(animal);
      }
      return newSet;
    });
  };

  return (
    <div>
      <title>MathsWorld London – Codebreaking Solution</title>
      <h1>Codebreaking</h1>
      <h2 style={{textAlign: 'center'}}>Did you find all these animals?</h2>
      <div className="row" style={{gap: '1rem'}}>
        {ANIMALS.map((animal) => (
          <div
            key={animal}
            className={
              'relative cursor-pointer rounded-lg border-[3px] border-[#aaa] transition-[background,opacity] duration-200 [&_img]:block [&_img]:rounded-lg [&_img]:mix-blend-multiply ' +
              (checkedAnimals.has(animal) ? 'bg-[#aaa] opacity-50' : 'bg-white')
            }
            onClick={() => toggleAnimal(animal)}>
            <Image
              src={`/images/codebreaking/${animal}.png`}
              alt={animal}
              width={150}
              height={150}
            />
            <div className="mx-0 mt-[-20px] mb-[5px] text-center font-bold">
              {toTitleCase(animal)}
            </div>
            <div
              className={
                'absolute top-1.5 right-1.5 size-5 rounded-[20px] border-2 bg-white ' +
                (checkedAnimals.has(animal)
                  ? "border-white text-center text-[14px] leading-4 font-bold text-[#aaa] after:content-['✓']"
                  : 'border-[#aaa]')
              }></div>
          </div>
        ))}
      </div>
    </div>
  );
}
