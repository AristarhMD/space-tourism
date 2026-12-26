# Frontend Mentor - Space tourism multi-page website solution

This is a solution to the [Space tourism multi-page website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Features](#features)
  - [Screenshot](#screenshot)
  - [Links](#links)
  - [Running locally](#running-locally)
  - [Project structure](#project-structure)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each of the website's pages depending on their device's screen size
- See hover states for all interactive elements on the page
- View each page and be able to toggle between the tabs to see new information

### Features

- **Four pages with client-side routing** – Home (`/`), Destination (`/destination`), Crew (`/crew`) and Technology (`/technology`), all sharing one header, navigation and page background.
- **A background for every page** – each route has its own space background, with separate mobile, tablet and desktop images.
- **Home** – the "So, you want to travel to Space" intro and a round **Explore** button. On hover and while pressed, the button's text fades and a large translucent ring grows around it.
- **Destination** – tabs for the Moon, Mars, Europa and Titan. Each shows its image, description, average distance and estimated travel time.
- **Crew** – four crew members with their role, name, bio and photo, switched with the dots below the text.
- **Technology** – three numbered buttons for _Launch vehicle_, _Spaceport_ and _Space capsule_. A portrait image is used on desktop and a landscape one on tablet and mobile.
- **Smooth slides** – the content moves sideways while the active slide fades and scales in. On touch screens, a swipe of at least 50 px changes the slide, and it wraps around from the last slide to the first.
- **Navigation** – a frosted-glass bar with numbered links on tablet and desktop, with an underline for the active link and a fainter one on hover. On mobile, a hamburger button opens a blurred side panel that closes with the X button, a click outside it or a click on any link.
- **Data from one file** – the destinations, crew and technology content all come from `data.json`.
- **Optimised images** – the crew and destination images come in WebP and PNG versions.

### Screenshot

![](./preview/mobile-first-page.png)
![](./preview/mobile-first-page-nav.png)
![](./preview/tab-second-page.png)
![](./preview/desk-third-page.png)

### Links

- Solution URL: [GitHub](https://github.com/AristarhMD/space-tourism.git)
- Live Site URL: [netlify](https://space-tourism-vn.netlify.app/)

### Running locally

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# lint the code
npm run lint

# create a production build in dist/
npm run build

# preview the production build
npm run preview
```

> **Note:** the site uses client-side routing, so a direct visit to `/crew` (or any other page) only works if the host serves `index.html` for every route. On Netlify, for example, add a `public/_redirects` file containing `/*  /index.html  200`.

### Project structure

```
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
├── public
│   └── assets
│       ├── backgrounds           # Page backgrounds (mobile, tablet, desktop)
│       ├── crew                  # Crew photos (PNG and WebP)
│       ├── destination           # Planet and moon images (PNG and WebP)
│       ├── technology            # Portrait and landscape photos
│       ├── shared                # Logo and menu icons
│       └── favicon-32x32.png
└── src
    ├── main.jsx                  # App entry point (BrowserRouter)
    ├── App.jsx                   # Routes
    ├── index.css                 # Tailwind import, theme tokens, text presets
    ├── data.json                 # Destinations, crew and technology content
    └── components
        ├── Home.jsx
        ├── Destination.jsx
        ├── Crew.jsx
        ├── Technology.jsx
        └── reusable
            ├── StaticPage.jsx          # Layout: header, navigation, mobile menu, page background
            ├── DestinationCarousel.jsx
            ├── CrewCarousel.jsx
            └── TechnologyCarousel.jsx
```

## My process

### Built with

- Semantic HTML5 markup
- [React 19](https://react.dev/) - JS library
- [React Router](https://reactrouter.com/) - Client-side routing with a shared layout route
- [Vite](https://vite.dev/) - Dev server and build tool
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`) - Utility-first styling with design tokens and text presets defined in CSS
- Flexbox
- Mobile-first workflow
- Touch events - Swipe navigation
- `<picture>` and WebP - Responsive, lighter images
- [ESLint](https://eslint.org/) - Flat config with the React Hooks and React Refresh rules
- [Bellefair](https://fonts.google.com/specimen/Bellefair), [Barlow](https://fonts.google.com/specimen/Barlow) and [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) - Typefaces from Google Fonts

### What I learned

**A layout route that changes the background per page.** The header, navigation and background live in one layout component, and each page renders into its `<Outlet />`. The layout reads the current path with `useLocation` and picks the matching mobile, tablet and desktop background classes:

```jsx
<Routes>
  <Route element={<StaticPage />}>
    <Route path="/" element={<Home />} />
    <Route path="/destination" element={<Destination />} />
    <Route path="/crew" element={<Crew />} />
    <Route path="/technology" element={<Technology />} />
  </Route>
</Routes>
```

```jsx
const location = useLocation();
const path = location.pathname.substring(1);

if (path === "destination")
  background =
    "bg-[url('/assets/backgrounds/background-destination-mobile.jpg')] md:bg-[url('/assets/backgrounds/background-destination-tablet.jpg')] xl:bg-[url('/assets/backgrounds/background-destination-desktop.jpg')]";
```

**Sliding content with one index.** Every slide sits in one row, and a single `activeSlide` index decides the offset. The row is `flex-row-reverse`, so a positive `translateX` brings the next slide into view. Each slide also fades and scales, depending on whether it's the active one:

```jsx
<div
  className="flex flex-row-reverse transition-all ease-initial duration-300"
  style={{ transform: `translateX(${activeSlide * 100}%)` }}
>
  {destinations.map((destination, idx) => (
    <img
      key={destination.name}
      src={destination.images.webp}
      alt={destination.name}
      className={`w-full h-full shrink-0 ${activeSlide === idx ? "opacity-100 scale-100" : "opacity-0 scale-0"} transition-all ease-initial duration-400`}
    />
  ))}
</div>
```

**Swipe gestures without a library.** The touch handlers remember where the finger started and where it is now. When it lifts, a distance of more than 50 px in either direction moves to the next or previous slide, wrapping at both ends:

```jsx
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
```

**Different images for different layouts with `<picture>`.** On the Technology page the design uses a tall portrait photo beside the text on desktop and a wide landscape one above the text on smaller screens. That's a different crop, not just a different size, so `<picture>` picks the file by breakpoint:

```jsx
<picture key={idx} className="w-full h-full shrink-0">
  <source media="(min-width: 1280px)" srcSet={tech.images.portrait} />
  <source media="(min-width: 768px)" srcSet={tech.images.landscape} />
  <img
    src={tech.images.portrait}
    alt={tech.name}
    className="w-full h-full object-cover ..."
  />
</picture>
```

**A hover effect made from a ring.** The Explore button's halo is a very wide, translucent `ring`. On hover (and while pressed, for touch screens) the ring appears and the text dims, so there's no extra element to animate:

```jsx
<NavLink
  to="/destination"
  className="shrink-0 size-36 md:size-68 uppercase text-blue-900 bg-white rounded-full hover:text-blue-900/50 hover:ring-88 active:text-blue-900/50 active:ring-88 ring-white/10 flex items-center justify-center"
>
  explore
</NavLink>
```

### Continued development

- **Routing**
  - There's no catch-all route, so an unknown URL renders a blank page. A "Page not found" route would cover it.
  - Both `react-router` and `react-router-dom` are installed, but only `react-router` is imported, so `react-router-dom` can be removed.
- **Code duplication** – the three carousels repeat the same slide state and swipe logic. A `useSwipeSlider(length)` hook would remove it. The four nearly identical `NavLink`s (twice, for the mobile and the desktop navigation) could be generated from an array, and the chain of `if`s for the background could be a lookup object keyed by path.
- **Fixed heights** – several containers use fixed heights (`xl:h-183.5`, and `h-40.5` on the crew bio), which could clip longer text or larger text sizes.
- **Favicon** – `index.html` points to `/favicon.svg`, which doesn't exist. The provided `favicon-32x32.png` in `public/assets` isn't used.
- **Cleanup** – remove the unused icon files in `public/assets/shared` (the logo and icons are inlined in `StaticPage.jsx`), and merge `preset-8` and `preset-8-m`, which are identical.

### Useful resources

- [React documentation](https://react.dev/) - Reference for state and rendering lists.
- [React Router documentation](https://reactrouter.com/) - Layout routes, `Outlet` and `NavLink`.
- [Tailwind CSS documentation](https://tailwindcss.com/docs) - Covers the v4 CSS-first setup with `@theme` and `@utility`.
- [MDN: The Picture element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture) - Art direction and image formats.
- [MDN: Touch events](https://developer.mozilla.org/en-US/docs/Web/API/Touch_events) - `touchstart`, `touchmove` and `touchend`.

## Author

- GitHub - [@Victor Nani](https://github.com/AristarhMD)
- Frontend Mentor - [@Victor Nani](https://www.frontendmentor.io/profile/AristarhMD)
- LinkedIn - [@Victor Nani](https://www.linkedin.com/in/victor-nani-4b7a13179/)

## Acknowledgments

Thanks to [Frontend Mentor](https://www.frontendmentor.io) for the challenge, the design and the starter assets.
