import TechnologyCarousel from "./reusable/TechnologyCarousel.jsx";
export default function Technology() {
  return (
    <section className="py-6 md:pt-10 md:pb-0 xl:py-12">
      <div className="flex flex-col gap-16 xl:gap-6">
        <div className="mx-auto section-width">
          <h1 className="preset-6-m md:preset-5-t xl:preset-5 text-white flex gap-6 justify-center md:justify-start uppercase">
            <span className="opacity-25">03</span>space launch 101
          </h1>
        </div>
        <TechnologyCarousel />
      </div>
    </section>
  );
}
