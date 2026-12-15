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

function Animal({name, checked, onClick}: {name: string; checked: boolean; onClick: () => void}) {
  return (
    <button
      aria-pressed={checked}
      className={`relative cursor-pointer rounded-lg border-3 p-0 border-neutral-400 transition ${checked ? 'bg-neutral-400 opacity-50' : 'bg-white'}`}
      onClick={onClick}>
      <Image
        src={`/images/codebreaking/${name}.png`}
        alt={name}
        width={150}
        height={150}
        className="block h-auto w-full rounded-lg mix-blend-multiply"
      />
      <span className="-mt-5 mb-1 block text-center font-bold">{toTitleCase(name)}</span>
      <span
        className={`absolute top-1.5 right-1.5 size-5 rounded-full border-2 bg-white text-center text-sm leading-4 font-bold text-neutral-400 ${checked ? 'border-white' : 'border-neutral-400'}`}>
        {checked && '✓'}
      </span>
    </button>
  );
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
      <h2 className="text-center">Did you find all these animals?</h2>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-4">
        {ANIMALS.map((animal) => (
          <Animal
            key={animal}
            name={animal}
            checked={checkedAnimals.has(animal)}
            onClick={() => toggleAnimal(animal)}
          />
        ))}
      </div>
    </div>
  );
}
