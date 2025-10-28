import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

export default function Carousel({ photos = [] }) {
  const [index, setIndex] = useState(0);
  const go = (dir) =>
    setIndex((i) => (i + dir + photos.length) % photos.length);

  if (!photos.length) return null;

  return (
    <div className="relative w-full h-[500px] overflow-hidden">
      <img
        src={photos[index]}
        alt="banner"
        className="w-full h-full object-cover block"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/40 to-transparent" />
      <button
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 text-slate-800 text-xl shadow ring-1 ring-black/10 flex items-center justify-center"
        onClick={() => go(-1)}
        aria-label="Prev"
      >
        <FontAwesomeIcon icon={faAngleLeft} />
      </button>
      <button
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center rounded-full bg-white/95 text-slate-800 text-xl shadow ring-1 ring-black/10"
        onClick={() => go(1)}
        aria-label="Next"
      >
        <FontAwesomeIcon icon={faChevronRight} />
      </button>

      <div className="absolute left-1/2 -translate-x-1/2 bottom-4">
        <div className="flex gap-2 px-2 py-2">
          {photos.map((p, i) => (
            <button
              key={p}
              className={`w-14 h-14 rounded-xl overflow-hidden ring-2 transition-all duration-200 ${
                i === index
                  ? "ring-white shadow-xl scale-105 "
                  : "ring-transparent opacity-70 hover:opacity-90"
              }`}
              onClick={() => setIndex(i)}
            >
              <img
                src={p}
                alt={`thumb-${i}`}
                className=" object-cover block w-full h-full"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
