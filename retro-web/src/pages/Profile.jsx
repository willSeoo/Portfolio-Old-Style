import profileImg from "../assets/me4.jpg";
import React, { useState } from "react";

export default function Profile() {
  // 👇 default 0 = item pertama langsung kebuka
  const [open, setOpen] = useState(0);
  const [copied, setCopied] = useState(false);

  const toggle = (index) => {
    if (open === index) {
      setOpen(null); // close kalau klik item yang sama
    } else {
      setOpen(index); // buka yang diklik & otomatis tutup lainnya
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("williyanto555@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const experiences = [
    {
      role: "Graphic Designer (Production)",
      company: "Petals & Vine",
      year: "2024",
      points: [
        "Designed print-ready materials",
        "Prepared production files (CMYK, bleed, trim)",
        "Coordinated with production team",
      ],
    },
    {
      role: "Graphic Designer",
      company: "PT Ingco Teknikna Indonesia",
      year: "2024",
      points: [
        "Managed marketing materials end-to-end",
        "Designed print & digital assets",
        "Created motion graphics",
      ],
    },
    {
      role: "Graphic Design Intern",
      company: "UNPRI",
      year: "2023",
      points: [
        "Prepared print-ready layouts",
        "Designed institutional visuals",
      ],
    },
  ];

  return (
    <div className="p-8 text-sm">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col md:flex-row gap-8">

        <div className="flex justify-center md:justify-start">
          <img
            src={profileImg}
            alt="Willi Yanto"
            className="w-36 h-48 md:w-44 md:h-60 object-cover rounded-md border"
          />
        </div>

        <div className="flex-1">
          <h1 className="md:text-3xl text-xl font-bold mb-4 profile-header-hi">
            Hey, I'm Will{" "}
            <span className="text-sm md:text-2xl">
              ⎛⎝( ` ᢍ ´ )⎠⎞ᵐᵘʰᵃʰᵃ
            </span>
          </h1>

          <p className="text-neutral-600 leading-4 md:text-lg text-md mt-2">
            <span className="text-yellow-600 font-semibold">
              Im a UI/UX – Product Designer
            </span>{" "}
            with a background in Graphic Design and Information Systems,
            combining visual sensibility with structured, systems-driven
            thinking.{" "}
            <span className="text-yellow-600">
              Focused on design thinking, UX strategy, and delivering thoughtful
              digital experiences through research, problem framing, and
              iterative design.
            </span>{" "}
            Experienced in translating complex requirements into clear,
            user-centered interfaces while maintaining strong visual execution
            and consistency. Passionate about building products that are not
            only aesthetically refined, but also functional, scalable, and
            aligned with real user needs and business goals. Also a book lover
            ^⎚-⎚^.
          </p>
        </div>
      </div>

      <br />

      {/* ================= EXPERIENCE ================= */}
      <div className="experience-title">
        <h2 className="text-2xl text-yellow-500 font-bold mb-6 border-b pb-2">
          Experience
        </h2>

        {experiences.map((exp, index) => (
          <div key={index} className="mb-6 text-lg border-b pb-4">

            <div
              onClick={() => toggle(index)}
              className="cursor-pointer hover:bg-neutral-100 transition px-2 py-2 rounded"
            >
              <div className="flex justify-between items-center">

                <div>
                  <h3 className="font-semibold">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-neutral-500 mt-1">
                    {exp.company}
                  </p>
                </div>

                <div className="flex items-center gap-6">
                  <span className="text-xs text-black font-bold">
                    {exp.year}
                  </span>
                </div>

              </div>
            </div>

            {/* DROPDOWN */}
            {open === index && (
              <ul className="mt-4 pl-5 list-disc list-inside text-sm text-neutral-500 space-y-1.5">
                {exp.points.map((point, i) => (
                  <li key={i} className="leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>
            )}

          </div>
        ))}
      </div>

      {/* ================= CONTACT ================= */}
      <div className="mt-12 border-t pt-6">

        <p className="uppercase text-xs tracking-widest text-neutral-500 mb-4">
          Find me on
        </p>

        <div className="flex gap-4 text-sm">

          <a
            href="https://github.com/willSeoo"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-[#0000FF]"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-[#0000FF]"
          >
            LinkedIn
          </a>

          <button
            onClick={copyEmail}
            className="hover:underline cursor-pointer text-[#0000FF]"
          >
            Email
          </button>

        </div>
      </div>

      {/* COPY POPUP */}
      {copied && (
        <div className="fixed bottom-6 right-6 bg-black text-white text-md px-4 py-2 rounded shadow">
          Email copied!
        </div>
      )}

    </div>
  );
}