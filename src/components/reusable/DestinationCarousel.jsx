import { useState } from "react";
import data from "../../data.json";

export default function DestinationCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const minSwipeDistance = 50;
  const destinations = data.destinations;

  const handleChangeSlide = (idx) => {
    setActiveSlide(idx);
  };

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
      activeSlide === destinations.length - 1
        ? setActiveSlide(0)
        : setActiveSlide((prev) => prev + 1);
    }
    if (isRightSwipe) {
      activeSlide === 0
        ? setActiveSlide(destinations.length - 1)
        : setActiveSlide((prev) => prev - 1);
    }
  };

  return (
    <div className="flex flex-col xl:flex-row xl:items-center xl:justify-center gap-8 w-full xl:h-183.5">
      {/* Images div */}
      <div
        className="xl:w-1/2"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="mx-auto size-37.5 md:size-75 xl:size-120 my-6.5 md:my-10.5 xl:my-0 overflow-hidden">
          <div
            className="flex flex-row-reverse transition-all ease-initial duration-300"
            style={{ transform: `translateX(${activeSlide * 100}%)` }}
          >
            {destinations.map((destination, idx) => (
              <img
                key={destination.name}
                src={destination.images.png}
                alt={destination.name}
                srcSet={destination.images.webp}
                className={`w-full h-full shrink-0 ${activeSlide === idx ? "opacity-100 scale-100" : "opacity-0 scale-0"} transition-all ease-initial duration-400`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6 mx-auto w-full md:w-[74.41%] xl:w-1/2 xl:px-13 ">
        {/* Active slide */}
        <ul className="flex items-start px-10 xl:px-0 justify-center xl:justify-start gap-8 preset-8-m md:preset-8 w-full text-blue-300 h-8 uppercase">
          {destinations.map((destination, idx) => (
            <li
              key={destination.name}
              className={`h-full cursor-pointer ${idx === activeSlide ? "border-b-[3px] border-white" : "border-b-[3px] border-transparent hover:border-white/50"}`}
              onClick={() => handleChangeSlide(idx)}
            >
              {destination.name}
            </li>
          ))}
        </ul>

        {/* Description of the slide */}
        <div
          className="overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex flex-row-reverse transition-all ease-initial duration-300 "
            style={{ transform: `translateX(${activeSlide * 100}%)` }}
          >
            {destinations.map((destination, idx) => (
              <div
                key={idx}
                className="w-full h-full shrink-0 text-center xl:text-left flex flex-col gap-4"
              >
                <h2 className="preset-2-m md:preset-2 text-white uppercase">
                  {destination.name}
                </h2>
                <p className="preset-9-m md:preset-9-t xl:preset-9 text-blue-300">
                  {destination.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <hr className="border-white/25" />

        {/* Distance and travel time */}
        <div className="flex flex-col md:flex-row justify-between gap-6">
          <div className="overflow-hidden flex flex-col gap-3 items-center xl:items-start xl:w-1/2">
            <p className="preset-7 text-blue-300">AVG. DISTANCE</p>
            <div
              className="flex flex-row-reverse transition-all ease-initial duration-300"
              style={{ transform: `translateX(${activeSlide * 100}%)` }}
            >
              {destinations.map((destination, idx) => (
                <div
                  key={idx}
                  className="w-full h-full shrink-0 text-center flex flex-col gap-4 preset-6 text-white uppercase xl:text-left xl:pr-10"
                >
                  <p>{destination.distance}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden flex flex-col gap-3 items-center xl:items-start xl:w-1/2">
            <p className="preset-7 text-blue-300 uppercase">Est. travel time</p>
            <div
              className="flex flex-row-reverse transition-all ease-initial duration-300"
              style={{ transform: `translateX(${activeSlide * 100}%)` }}
            >
              {destinations.map((destination, idx) => (
                <div
                  key={idx}
                  className="w-full h-full shrink-0 text-center flex flex-col gap-4 preset-6 text-white uppercase xl:text-left"
                >
                  <p>{destination.travel}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
