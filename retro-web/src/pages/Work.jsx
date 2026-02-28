import React from "react";

import cardweb from "../assets/compare2.png";
import thumbnailBK from "../assets/BK/thumbnailBK.png";
import coverPortfolio from "../assets/covef.jpg";
import thumbnailINGCO from "../assets/thumbnailINGCO5.png";
import thumbnailPV from "../assets/thumbnailPV.png";
import thumbnailUNPRI from "../assets/thumbnailUNPRI.png";

export default function Work({ setActive }) {

  const items = [
    {
      title: "BK PWA App",
      image: thumbnailBK,
      key: "project-bk",
    },
    {
      title: "Ingco Indonesia",
      image: thumbnailINGCO,
      key: "project-ingco",
    },
    {
      title: "ComicK Redesign",
      image: cardweb,
      key: "project-webdesign",
    },
    {
      title: "Petals & Vines",
      image: thumbnailPV,
      key: "project-pv",
    },
    {
      title: "Graphic Design",
      image: coverPortfolio,
      external: "https://www.behance.net/gallery/199180973/PORTOFOLIO",
    },
    {
      title: "Unpri Rectorate",
      image: thumbnailUNPRI,
      key: "project-unpri",
    },
  ];

  return (
    <div className="p-8">

      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">
          Project Showcase
        </h1>
        <p className="text-md text-neutral-500">
          A collection of selected works.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {items.map((item, i) => (

          item.external ? (

            // 🔗 external link (Behance)
            <a
              key={i}
              href={item.external}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border rounded-md overflow-hidden hover:shadow-md transition"
            >
              <CardContent item={item}/>
            </a>

          ) : (

            // 💾 internal project (ubah content)
            <div
              key={i}
              onClick={() => setActive(item.key)}
              className="group block border rounded-md overflow-hidden hover:shadow-md transition cursor-pointer"
            >
              <CardContent item={item}/>
            </div>

          )

        ))}

      </div>
    </div>
  );
}

function CardContent({ item }) {
  return (
    <>
      <div className="overflow-hidden">
        <img
          src={item.image}
          className="w-full h-40 object-cover group-hover:scale-105 transition duration-300"
        />
      </div>

      <div className="p-3 border-t">
        <p className="text-sm font-medium title-work">
          {item.title}
        </p>
      </div>
    </>
  );
}