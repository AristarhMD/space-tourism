import { useState } from "react";
import data from "../../data.json";

export default function TechnologyCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const minSwipeDistance = 50;

  const technology = data.technology;

  const handleChangeSlide = (idx) => setActiveSlide(idx);

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      activeSlide === technology.length - 1
        ? setActiveSlide(0)
        : setActiveSlide((prev) => prev + 1);
    }
    if (isRightSwipe) {
      activeSlide === 0
        ? setActiveSlide(technology.length - 1)
        : setActiveSlide((prev) => prev - 1);
    }
  };

  return (
    <div className="flex flex-col xl:flex-row-reverse xl:items-center xl:h-183.5 xl:ml-[11.45%] gap-8 overflow-hidden">
      {/* Images */}
      <div
        className="overflow-hidden xl:w-[47.68%]"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex flex-row-reverse items-center h-64.5 md:h-89.25 xl:h-auto transition-all ease-in-out duration-300"
          style={{ transform: `translateX(${activeSlide * 100}%)` }}
        >
          {technology.map((tech, idx) => (
            <picture key={idx} className="w-full h-full shrink-0">
              <source
                media="(min-width: 1280px)"
                srcSet={tech.images.portrait}
              />
              <source
                media="(min-width: 768px)"
                srcSet={tech.images.landscape}
              />
              <img
                src={tech.images.portrait}
                alt={tech.name}
                className={`w-full h-full object-cover xl:object-contain object-bottom md:object-center transition-all ease-in-out duration-300 ${idx === activeSlide ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
              />
            </picture>
          ))}
        </div>
      </div>

      {/* Navigation and info */}
      <div className="section-width mx-auto flex items-center flex-col xl:flex-row gap-10 xl:gap-16 xl:min-w-158.75 xl:max-w-[49.80%]">
        {/* Navigation */}
        <ul className="preset-4-m md:preset-4-t xl:preset-4 flex xl:flex-col gap-4 xl:gap-8 items-center justify-center">
          {technology.map((_, idx) => (
            <li
              key={idx}
              className={`cursor-pointer size-10 md:size-14 xl:size-20 border border-white/25 rounded-full flex items-center justify-center ${idx === activeSlide ? "bg-white border-white text-blue-900" : "text-white hover:border-white"}`}
              onClick={() => handleChangeSlide(idx)}
            >
              <button className="cursor-pointer">{idx + 1}</button>
            </li>
          ))}
        </ul>

        {/* Info */}
        <div
          className="overflow-hidden md:w-[74.41%] xl:w-full"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex transition-all duration-300 ease-in-out flex-row-reverse"
            style={{ transform: `translateX(${activeSlide * 100}%)` }}
          >
            {technology.map((tech, idx) => (
              <div
                key={idx}
                className={`flex flex-col items-center xl:items-start  justify-center gap-4 xl:gap-6 shrink-0 w-full transition-all ease-in-out duration-300 ${idx === activeSlide ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
              >
                <h2 className="uppercase text-white flex flex-col gap-4 preset-3-m md:preset-3-t xl:preset-3 text-center xl:text-left">
                  <span className="preset-4-m md:preset-4-t xl:preset-4 opacity-50">
                    the terminology...
                  </span>
                  {tech.name}
                </h2>
                <p className="preset-9-m md:preset-9-t xl:preset-9 text-blue-300 text-center xl:text-left">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
