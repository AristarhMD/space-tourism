import { NavLink } from "react-router";

export default function Home() {
  return (
    <section className="pt-6 pb-35.75 md:py-32 h-full ">
      <div className="section-width mx-auto flex flex-col xl:flex-row gap-30 md:gap-16.5 items-center xl:justify-between xl:pt-72.25">
        <div className="mx-auto xl:ml-0 text-center xl:text-left flex flex-col xl:max-w-135 gap-6">
          <p className="preset-6-m md:preset-5 text-blue-300">
            SO, YOU WANT TO TRAVEL TO
          </p>
          <h1 className="preset-1-m md:preset-1 text-white">SPACE</h1>
          <p className="preset-9-m md:preset-9-t xl:preset-9 mx-auto md:w-[74.41%] xl:w-full text-blue-300">
            Let’s face it; if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we’ll give you a truly out of this
            world experience!
          </p>
        </div>

        <NavLink
          to="/destination"
          className="shrink-0 size-36 md:size-68 uppercase preset-4-m md:preset-4 text-blue-900 bg-white rounded-full hover:text-blue-900/50 hover:ring-88 active:text-blue-900/50 active:ring-88 ring-white/10 flex items-center justify-center"
        >
          explore
        </NavLink>
      </div>
    </section>
  );
}
