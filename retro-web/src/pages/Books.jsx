import { useState } from "react";
import Five from "../assets/fiveCover.jpg";
import Morrie from "../assets/tuesdayCover.jpg";

import FivePDF from "../assets/fivePeople.pdf";
// kalau ada pdf morrie tinggal import juga

export default function Books() {
  const [selectedBook, setSelectedBook] = useState(null);

  const books = [
    {
      title: "The Five People You Meet in Heaven",
      cover: Five,
      pdf: FivePDF,
      rating: 5,
    },
    {
      title: "Tuesdays with Morrie",
      cover: Morrie,
      pdf: null, // nanti isi kalau ada
      rating: 4,
    },
  ];

  // Kalau ada buku yang dipilih → tampilkan PDF viewer
  if (selectedBook) {
    return (
      <div className="p-6">

        <button
          onClick={() => setSelectedBook(null)}
          className="mb-4 border px-3 py-1 text-sm"
        >
          ← Back to Books
        </button>

        {/* <h2 className="text-lg mb-4">{selectedBook.title}</h2> */}

        {selectedBook.pdf ? (
          <iframe
            src={selectedBook.pdf}
            title="PDF Viewer"
            className="w-full h-[600px] border"
          />
        ) : (
          <p>PDF not available.</p>
        )}

      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-lg mb-6">MY BOOKS ARCHIVE...</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 ">

        {books.map((book, index) => (
          <div
            key={index}
            onClick={() => setSelectedBook(book)}
            className="cursor-pointer group"
          >
            <img
              src={book.cover}
              className="w-45 h-64 object-cover border group-hover:scale-101 transition"
            />

            <div className="mt-2 max-w-45 text-sm font-medium truncate">
              {book.title}
            </div>

            <div className="text-yellow-500 text-sm">
              {"★".repeat(book.rating)}
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}