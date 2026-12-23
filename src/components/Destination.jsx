import DestinationCarousel from "./reusable/DestinationCarousel";

export default function Destination() {
  return (
    <section className="py-6 md:py-10 xl:py-12 h-full">
      <div className="section-width mx-auto flex flex-col items-center gap-6">
        <h1 className="preset-6-m md:preset-5-t xl:preset-5 text-white flex gap-6 justify-center md:self-start">
          <span className="opacity-25">01</span>PICK YOUR DESTINATION
        </h1>
        <DestinationCarousel />
      </div>
    </section>
  );
}
