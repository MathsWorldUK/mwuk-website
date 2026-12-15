const IMAGES = [
  {id: 1, w: 1, h: 1},
  {id: 2, w: 2, h: 2, grid: '1/2/3/4'},
  {id: 3, w: 1, h: 1},
  {id: 4, w: 1, h: 1, grid: '1/5/3/7'},
  {id: 5, w: 1, h: 1},
  {id: 6, w: 1, h: 1, grid: '2/1/4/1'},
  {id: 7, w: 1, h: 1},
  {id: 8, w: 1, h: 1},
  {id: 9, w: 1, h: 1, grid: '3/2/5/5'},
  {id: 10, w: 1, h: 1, grid: '3/5/4/7'},
  {id: 11, w: 1, h: 1, grid: '3/7/5/8'},
  {id: 12, w: 1, h: 1},
  {id: 13, w: 1, h: 1},
  {id: 14, w: 1, h: 1},
];

export function Hero() {
  return (
    <div className="mt-12 mb-20 grid grid-cols-[repeat(7,100px)] grid-rows-[repeat(4,100px)] gap-5 max-[871px]:grid-cols-[repeat(7,11vw)] max-[871px]:grid-rows-[repeat(4,11vw)] max-[871px]:gap-[2.2vw]">
      {IMAGES.map((i) => (
        <div
          className="group tile overflow-hidden max-[871px]:rounded-[2.2vw]"
          style={{gridArea: i.grid}}
          key={i.id}>
          <div
            className="size-full bg-cover transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-5"
            style={{
              backgroundImage: `url(/images/hero1/hero-${i.id}.jpg)`,
            }}></div>
        </div>
      ))}
    </div>
  );
}
