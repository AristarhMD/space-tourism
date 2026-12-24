import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router";

export default function Header() {
  const [showMenu, setShowMenu] = useState(false);

  const location = useLocation();
  const path = location.pathname.substring(1);
  let background;

  const logo = (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48">
      <g fill="none" fillRule="evenodd">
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
      <g fill="#D0D6F9" fillRule="evenodd">
        <path d="M0 0h24v3H0zM0 9h24v3H0zM0 18h24v3H0z" />
      </g>
    </svg>
  );

  const closeIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21">
      <g fill="#D0D6F9" fillRule="evenodd">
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
    <main
      className={`${background} bg-cover bg-no-repeat min-h-screen relative`}
    >
      <header className="py-6 md:py-0 md:pl-10 xl:pl-16 xl:pt-10 mx-auto w-[87.2%] md:w-full  flex justify-between items-center xl:relative xl:after:header-line">
        <NavLink to="/">{logo}</NavLink>
        <button
          className={`${showMenu ? "hidden" : ""} cursor-pointer md:hidden`}
          onClick={handleMobileMenu}
        >
          {hamburgerIcon}
        </button>

        {/* Mobile nav */}
        {showMenu && (
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowMenu(false)}
          >
            <div className="absolute  w-[67.73%] h-full right-0 pl-9 pt-10 flex flex-col gap-20 bg-blue-900/15 backdrop-blur-[80px]">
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
                          : "border-r-[3px] border-transparent hover:border-white/50"
                      }
                      onClick={() => setShowMenu(false)}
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
                          : "border-r-[3px] border-transparent hover:border-white/50"
                      }
                      onClick={() => setShowMenu(false)}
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
                          : "border-r-[3px] border-transparent hover:border-white/50"
                      }
                      onClick={() => setShowMenu(false)}
                    >
                      <span>02</span>Crew
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/technology"
                      className={({ isActive }) =>
                        isActive
                          ? "border-r-[3px] border-white"
                          : "border-r-[3px] border-transparent hover:border-white/50"
                      }
                      onClick={() => setShowMenu(false)}
                    >
                      <span>03</span>Technology
                    </NavLink>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        )}

        {/* Tablet / Desktop nav */}
        <nav className="hidden md:flex h-24 px-10 xl:pl-39.75 xl:pr-16 bg-white/5 backdrop-blur-[80px]">
          <ul className="preset-8 text-white flex justify-center items-center gap-12">
            <li className="h-full flex items-center relative">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? " after:desktop-border"
                    : "hover:after:desktop-border-hover"
                }
              >
                <span>00</span>Home
              </NavLink>
            </li>
            <li className="h-full flex items-center relative">
              <NavLink
                to="/destination"
                className={({ isActive }) =>
                  isActive
                    ? " after:desktop-border"
                    : "hover:after:desktop-border-hover"
                }
              >
                <span>01</span>Destination
              </NavLink>
            </li>
            <li className="h-full flex items-center relative">
              <NavLink
                to="/crew"
                className={({ isActive }) =>
                  isActive
                    ? "after:desktop-border"
                    : "hover:after:desktop-border-hover"
                }
              >
                <span>02</span>Crew
              </NavLink>
            </li>
            <li className="h-full flex items-center relative">
              <NavLink
                to="/technology"
                className={({ isActive }) =>
                  isActive
                    ? " after:desktop-border"
                    : "hover:after:desktop-border-hover"
                }
              >
                <span>03</span>Technology
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>
      <Outlet />
    </main>
  );
}
