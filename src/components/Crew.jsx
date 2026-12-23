import CrewCarousel from "./reusable/CrewCarousel";

export default function Crew() {
  return (
    <section className="py-6 md:pt-10 md:pb-0 xl:py-12">
      <div className="mx-auto section-width flex flex-col gap-16 xl:gap-6">
        <h1 className="preset-6-m md:preset-5-t xl:preset-5 text-white flex gap-6 justify-center md:self-start">
          <span className="opacity-25">02</span>MEET YOUR CREW
        </h1>
        <CrewCarousel />
      </div>
    </section>
  );
}
