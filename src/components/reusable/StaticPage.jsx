import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router";

export default function Header() {
  const [showMenu, setShowMenu] = useState(false);

  const location = useLocation();
  const path = location.pathname.substring(1);
  let background;

  const logo = (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48">
      <g fill="none" fill-rule="evenodd">
        <circle cx="24" cy="24" r="24" fill="#FFF" />
        <path
          fill="#0B0D17"
          d="M24 0c0 16-8 24-24 24 15.718.114 23.718 8.114 24 24 0-16 8-24 24-24-16 0-24-8-24-24z"
        />
      </g>
    </svg>
  );

  const hamburgerIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="21">
      <g fill="#D0D6F9" fill-rule="evenodd">
        <path d="M0 0h24v3H0zM0 9h24v3H0zM0 18h24v3H0z" />
      </g>
    </svg>
  );

  const closeIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21">
      <g fill="#D0D6F9" fill-rule="evenodd">
        <path d="M2.575.954l16.97 16.97-2.12 2.122L.455 3.076z" />
        <path d="M.454 17.925L17.424.955l2.122 2.12-16.97 16.97z" />
      </g>
    </svg>
  );

  // Check active path and get correct background img
  if (path === "")
    background =
      "bg-[url('/assets/backgrounds/background-home-mobile.jpg')] md:bg-[url('/assets/backgrounds/background-home-tablet.jpg')] xl:bg-[url('/assets/backgrounds/background-home-desktop.jpg')] xl:bg-center";
  if (path === "destination")
    background =
      "bg-[url('/assets/backgrounds/background-destination-mobile.jpg')] md:bg-[url('/assets/backgrounds/background-destination-tablet.jpg')] xl:bg-[url('/assets/backgrounds/background-destination-desktop.jpg')]";
  if (path === "crew")
    background =
      "bg-[url('/assets/backgrounds/background-crew-mobile.jpg')] md:bg-[url('/assets/backgrounds/background-crew-tablet.jpg')] xl:bg-[url('/assets/backgrounds/background-crew-desktop.jpg')]";
  if (path === "technology")
    background =
      "bg-[url('/assets/backgrounds/background-technology-mobile.jpg')] md:bg-[url('/assets/backgrounds/background-technology-tablet.jpg')] xl:bg-[url('/assets/backgrounds/background-technology-desktop.jpg')]";

  // Handle mobile menu
  const handleMobileMenu = () => {
    return setShowMenu((prev) => !prev);
  };

  return (
    <main className={`${background} bg-cover bg-no-repeat min-h-full relative`}>
      <header className="py-6 md:pl-10 xl:pl-16 mx-auto w-[87.2%] md:w-full  flex justify-between items-center">
        <NavLink to="/">{logo}</NavLink>
        <button
          className={`${showMenu ? "hidden" : ""} cursor-pointer md:hidden`}
          onClick={handleMobileMenu}
        >
          {hamburgerIcon}
        </button>

        {showMenu && (
          <div className="fixed inset-0">
            <div className="absolute z-1 w-[67.73%] h-full right-0 pl-9 pt-10 flex flex-col gap-20 bg-blue-900/15 backdrop-blur-[80px]">
              <button
                className="cursor-pointer ml-auto mr-6"
                onClick={handleMobileMenu}
              >
                {closeIcon}
              </button>
              <nav>
                <ul className="preset-8-m text-white flex flex-col justify-center items-start gap-8">
                  <li className="h-full">
                    <NavLink
                      to="/"
                      className={({ isActive }) =>
                        isActive
                          ? "border-r-[3px] border-white"
                          : "border-r-[3px] border-transparent "
                      }
                    >
                      <span>00</span>Home
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/destination"
                      className={({ isActive }) =>
                        isActive
                          ? "border-r-[3px] border-white"
                          : "border-r-[3px] border-transparent "
                      }
                    >
                      <span>01</span>Destination
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/crew"
                      className={({ isActive }) =>
                        isActive
                          ? "border-r-[3px] border-white"
                          : "border-r-[3px] border-transparent "
                      }
                    >
                      <span>02</span>Crew
                    </NavLink>
                  </li>
                  <li>
                    {" "}
                    <NavLink
                      to="/technology"
                      className={({ isActive }) =>
                        isActive
                          ? "border-r-[3px] border-white"
                          : "border-r-[3px] border-transparent "
                      }
                    >
                      <span>03</span>Technology
                    </NavLink>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        )}
      </header>
      <Outlet />
    </main>
  );
}
