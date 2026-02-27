import React, { useEffect, useRef, useState, useMemo } from "react";
import { Link } from "react-router-dom";

import cardweb from "../assets/compare2.png";
import thumbnailBK from "../assets/BK/thumbnailBK.png"; //W:1627 x H:847 px
import coverPortfolio from "../assets/covef.jpg";
import thumbnailINGCO from "../assets/thumbnailINGCO5.png";
import thumbnailPV from "../assets/thumbnailPV.png";
// import thumbnailPV2 from "../assets/thumbnailPV2.png";
import thumbnailUNPRI from "../assets/thumbnailUNPRI.png";

export default function Work({ dark }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const cardRefs = useRef([]);

  const isMobile = window.innerWidth < 640;

  /* ============================================================
     MOBILE — AUTO ACTIVE CARD
  ============================================================ */
  useEffect(() => {
  if (!isMobile) return;

  // ✅ Force first card active on initial load
  setActiveIndex(0);

  let hasScrolled = false;

  const handleScroll = () => {
    hasScrolled = true;

    const screenCenter = window.innerHeight / 2;
    let closestIndex = null;
    let minDistance = Infinity;

    cardRefs.current.forEach((el, i) => {
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const dist = Math.abs(center - screenCenter);

      if (dist < minDistance) {
        closestIndex = i;
        minDistance = dist;
      }
    });

    setActiveIndex(closestIndex);
  };

  // ⏳ Delay scroll logic slightly so layout fully settles
  const timer = setTimeout(() => {
    window.addEventListener("scroll", handleScroll);
  }, 150);

  return () => {
    clearTimeout(timer);
    window.removeEventListener("scroll", handleScroll);
  };
}, [isMobile]);


  /* ============================================================
     DATA
  ============================================================ */
  const items = [
    {
      title: "BK PWA App",
      media: { type: "image", src: thumbnailBK },
      logo: "https://api.iconify.design/mdi:cellphone.svg",
      path: "/project/BKapp",
      loop: ["PWA", "Simplicity", "Buttons", "Personal App"],
    },
    {
      title: "Ingco Indonesia",
      media: { type: "image", src: thumbnailINGCO },
      logo: "https://api.iconify.design/mdi:view-dashboard.svg",
      path: "/project/ingco",
      loop: ["Instagram Feeds", "Flyers", "Poster", "Print Design"],
    },
    {
      title: "ComicK PWA Redesign",
      favorite: true, // ⭐ FAVORITE
      media: { type: "image", src: cardweb },
      logo: "https://api.iconify.design/mdi:cellphone.svg",
      path: "/project/web-design",
      loop: ["UX Case Study", "Wireframe", "Redesign", "Protoyping"],
    },
    {
      title: "Petals&Vines",
      media: { type: "image", src: thumbnailPV },
      logo: "https://api.iconify.design/mdi:account-tie.svg",
      path: "/project/PV",
      loop: ["Mobile UX", "Micro Interaction", "Gesture", "Flow"],
    },
     {
      title: "Graphic Design",
      media: { type: "image", src: coverPortfolio },
      logo: "https://api.iconify.design/mdi:palette.svg",
      path: "https://www.behance.net/gallery/199180973/PORTOFOLIO",
      loop: ["Old Portofolio", "Banner", "Feeds", "Flyers","Book Design"],
    },
    {
      title: "Unpri Rectorate",
      media: { type: "image", src: thumbnailUNPRI },
      logo: "https://api.iconify.design/mdi:account-tie.svg",
      path: "/project/unpri",
      loop: ["Mobile UX", "Micro Interaction", "Gesture", "Flow"],
    },
   
  ];

  /* ============================================================
     MOBILE REORDER (FAVORITE KE INDEX 1)
  ============================================================ */
  const displayItems = useMemo(() => {
    if (!isMobile) return items;

    const arr = [...items];
    const favIndex = arr.findIndex((i) => i.favorite);
    if (favIndex === -1) return arr;

    const [fav] = arr.splice(favIndex, 1);
    arr.splice(1, 0, fav);
    return arr;
  }, [isMobile, items]);

  /* ============================================================
     RANDOM SPEED PER CARD
  ============================================================ */
  const speeds = useMemo(
    () =>
      displayItems.map(() => {
        const base = isMobile ? 11 : 18;
        const variance = Math.random() * 6;
        return `${base + variance}s`;
      }),
    [isMobile, displayItems]
  );

  return (
    <div
      className={`
        min-h-screen transition-colors duration-500
        ${dark ? "bg-[#121212] theme-dark" : "bg-[#f5f6f8] theme-light"}
      `}
    >
      {/* HEADER TEXT */}
<div className="max-w-5xl mx-auto px-4 pt-10 pb-6 text-center">
  <h1
    className={`text-3xl md:text-6xl font-semibold tracking-tight ${
      dark ? "text-white" : "text-gray-900"
    }`}
  >
    Project Showcase
  </h1>

  {/* SLANTED LINE */}
  <div className="flex justify-center mt-3">
    <span
      className={`w-62 md:w-120 h-[1px] -mt-1  rounded-full transform -rotate-1 ${
        dark ? "bg-white/70" : "bg-gray-900/70"
      }`}
    />
  </div>

 <p
  className={`mt-2 -mb-8 text-[14px] md:text-lg max-w-md md:max-w-lg mx-auto leading-normal ${
    dark ? "text-gray-300" : "text-gray-600"
  }`}
  >
    A collection of projects I’ve designed & Work on<br></br>Feel free to explore.
  </p>
</div>



  <div className="max-w-7xl mx-auto">
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 p-4 pt-8">
        {displayItems.map((item, i) => {
          const isActive = isMobile && activeIndex === i;
          const isFavorite = item.favorite;

          return (
            <Link key={i} to={item.path}>
              <div
                ref={(el) => (cardRefs.current[i] = el)}
                className={`
                  relative break-inside-avoid mb-5 w-full rounded-2xl md:rounded-[8px] p-3
                  flex flex-col gap-2 transition-all duration-300 group

                  ${
                  isFavorite
                  ? `
                      ring-1 ${dark ? "ring-white/40" : "ring-black/20"}
                      ${
                        dark
                          ? "shadow-[0_0_22px_rgba(255,255,255,0.35),0_0_40px_rgba(255,245,200,0.18)]"
                          : "shadow-[0_0_20px_rgba(0,0,0,0.18),0_0_30px_rgba(255,245,200,0.15)]"
                      }
                      ${dark ? "bg-[#1b1b1b]" : "bg-white"}
                    `
                      : dark
                      ? isActive
                        ? "bg-[#222222] ring-1 ring-white/20 shadow-lg"
                        : "bg-[#161616] ring-1 ring-white/20 shadow-md"
                      : isActive
                      ? "bg-gray-100 ring-1 ring-black/20 shadow-lg"
                      : "bg-white ring-1 ring-black/20 shadow-md"
                  } 

                  ${
                    !isMobile && dark
                      ? "hover:bg-[#222222]"
                      : !isMobile
                      ? "hover:bg-gray-100"
                      : ""
                  }
                `}
              >
                {/* ⭐ FAVORITE STAR */}
                {isFavorite && (
                  <div className="absolute top-3 right-5 z-20 text-[22px] text-[#fff6d0] drop-shadow-[0_0_8px_rgba(255,245,180,0.9)]">
                    ★
                  </div>
                )}

                {/* MEDIA */}
                <div
                  className={`rounded-xl p-0.5 overflow-hidden ${
                    dark ? "bg-[#252525]" : "bg-gray-100"
                  }`}
                >
                  <div className="relative rounded-lg overflow-hidden">
                    {dark && (
                      <div
                        className={`
                          absolute inset-0 bg-black/40 z-10 transition-opacity duration-300
                          ${
                            isMobile
                              ? isActive
                                ? "opacity-0"
                                : "opacity-100"
                              : "group-hover:opacity-0"
                          }
                        `}
                      />
                    )}

                    <img
                      src={item.media.src}
                      className={`
                        w-full object-cover transition-all duration-300
                        ${
                          dark
                            ? isMobile
                              ? isActive
                                ? "grayscale-0 brightness-100"
                                : "grayscale brightness-[0.7]"
                              : "grayscale brightness-[0.7] group-hover:grayscale-0 group-hover:brightness-100"
                            : ""
                        }
                      `}
                    />
                  </div>
                </div>

                {/* TITLE */}
                <div className="flex items-center justify-between px-1 mt-1 h-7">
                  <p
                    className={`text-[13px] font-medium ${
                      dark ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    {item.title}
                  </p>

                  <img
                    src={item.logo}
                    className={`w-4 h-4 ${
                      dark
                        ? "opacity-80 invert brightness-200"
                        : "opacity-70"
                    }`}
                  />
                </div>

                {/* LOOP TEXT */}
                <div className="relative h-6 overflow-hidden marquee-mask">
                  <div
                    className="marquee-track flex gap-6 px-3"
                    style={{
                      animationName: "marquee",
                      animationDuration: speeds[i],
                    }}
                  >
                    {[...Array(2)].map((_, idx) => (
                      <div
                        key={idx}
                        className={`flex gap-6 whitespace-nowrap text-[11px] tracking-widest marquee-blur ${
                          dark ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        {item.loop.map((el, j) => (
                          <span key={j} className="opacity-80">
                            {el}
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
  </div>


    </div>
  );
}
