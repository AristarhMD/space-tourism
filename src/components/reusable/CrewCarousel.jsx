import { useState } from "react";
import data from "../../data.json";

export default function CrewCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const crew = data.crew;

  const handleSlideChange = (idx) => setActiveSlide(idx);

  return (
    <div className="w-full flex flex-col xl:flex-row gap-8 md:gap-12 xl:gap-8 xl:justify-between xl:h-183.5">
      <div className="flex flex-col gap-6 xl:gap-10 xl:min-w-134.75 xl:max-w-1/2 xl:justify-between">
        <article className="overflow-hidden xl:h-full xl:flex xl:items-center">
          <div
            className="mx-auto flex flex-row-reverse md:w-[74.42%] xl:w-full transition-all ease-in-out duration-300 "
            style={{ transform: `translateX(${activeSlide * 100}%)` }}
          >
            {crew.map((person, idx) => (
              <div
                key={idx}
                className={`mx-auto  flex flex-col gap-6 text-center xl:text-left shrink-0 w-full transition-all ease-in-out duration-300 ${idx === activeSlide ? "opacity-100 scale-100" : "opacity-15 scale-15"}`}
              >
                <p className="preset-3-m md:preset-3-t xl:preset-3 text-white uppercase flex flex-col gap-2 md:gap-4 text-center xl:text-left">
                  <span className="preset-4-m md:preset-4-t xl:preset-4 opacity-50">
                    {person.role}
                  </span>
                  {person.name}
                </p>
                <p className="preset-9-m md:preset-9-t xl:preset-9 text-blue-300 h-40.5">
                  {person.bio}
                </p>
              </div>
            ))}
          </div>
        </article>

        {/* Navigation */}
        <div className="flex gap-4 items-center justify-center xl:justify-start xl:mb-12">
          {crew.map((_, idx) => (
            <button
              key={idx}
              className={`cursor-pointer size-2.5 xl:size-4 rounded-full bg-white ${idx === activeSlide ? "opacity-100" : "opacity-17 hover:opacity-50"} `}
              onClick={() => handleSlideChange(idx)}
            ></button>
          ))}
        </div>
      </div>

      {/* Image of the person */}
      <aside className="relative overflow-hidden xl:basis-134.75">
        <div
          className="mx-7 flex flex-row-reverse items-end transition-all ease-in-out duration-300 h-87.5 md:h-125.75 xl:h-auto xl:pb-7"
          style={{ transform: `translateX(${activeSlide * 100}%)` }}
        >
          {crew.map((person, idx) => (
            <img
              key={idx}
              src={person.images.png}
              alt={`Photo of the ${person.role} ${person.name}`}
              srcSet={person.images.webp}
              className={`shrink-0 w-full h-full object-contain transition-all ease-in-out duration-300 ${idx === activeSlide ? "opacity-100 scale-100" : "opacity-15 scale-15"}
              [-webkit-mask-image:linear-gradient(to_bottom,black_77%,transparent_100%)] mask-[linear-gradient(to_bottom,black_77%,transparent_100%)] md:[-webkit-mask-image:none] md:mask-none xl:[-webkit-mask-image:linear-gradient(to_bottom,black_77%,transparent_100%)] xl:mask-[linear-gradient(to_bottom,black_77%,transparent_100%)]`}
            />
          ))}
        </div>
      </aside>
    </div>
  );
}
