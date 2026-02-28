import { useState } from "react";
import foto1 from "../assets/Gunung.jpg";
import foto2 from "../assets/bae.jpeg";
import video1 from "../assets/Video.mp4";

export default function Archive() {
  const [selected, setSelected] = useState(null);

  const posts = [
    {
      type: "image",
      src: foto1,
      caption: "Random Hike",
      date: "Jan 2026",
    },
    {
      type: "image",
      src: foto2,
      caption: "Random day with good vibes",
      date: "Dec 2025",
    },
    {
      type: "video",
      src: video1,
      caption: "Cinematic short moment 🎬",
      date: "Nov 2025",
    },
  ];

  // =========================
  // PREVIEW MODE
  // =========================
  if (selected) {
    return (
     <div className="p-6">
  <button
    onClick={() => setSelected(null)}
    className="mb-6 text-sm underline opacity-70 hover:opacity-100"
  >
    ← Back to Archive
  </button>

  <div className="w-full flex justify-center">
    <div className="w-full max-w-xl text-center space-y-4">
      {selected.type === "image" ? (
        <img
          src={selected.src}
          alt=""
          className="w-full max-h-[75vh] object-contain rounded-lg shadow-xl"
        />
      ) : (
        <video
          src={selected.src}
          controls
          autoPlay
          className="w-full max-h-[75vh] object-contain rounded-lg shadow-xl"
        />
      )}

      <div className="space-y-1">
        <p className="text-sm opacity-60">{selected.date}</p>
        <p className="text-base">{selected.caption}</p>
      </div>
    </div>
  </div>
</div>
    );
  }

  // =========================
  // GRID GALLERY MODE
  // =========================
  return (
    <div className="p-6">
      <h1 className="text-lg mb-10 margin-bawah">ARCHIVE DUMP...</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {posts.map((post, index) => (
          <div
            key={index}
            onClick={() => setSelected(post)}
            className="relative cursor-pointer overflow-hidden rounded-md group"
          >
            {post.type === "image" ? (
              <img
                src={post.src}
                alt=""
                className="w-full h-40 object-cover group-hover:scale-110 transition duration-300"
              />
            ) : (
              <>
                <video
                  src={post.src}
                  className="w-full h-40 object-cover"
                  muted
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition">
                  <span className="text-white text-xl">▶</span>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}