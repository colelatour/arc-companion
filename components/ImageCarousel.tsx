
import React, { useState, useEffect } from 'react';

const CAROUSEL_IMAGES = [
  "https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=1000", // Sci-fi robot
  "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1000", // Space station
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000", // Tech planet
  "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1000", // Neon city
];

const ImageCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % CAROUSEL_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full aspect-video md:aspect-auto md:h-[500px] overflow-hidden bg-black group">
      {CAROUSEL_IMAGES.map((img, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={img}
            alt={`ARC Intel ${idx}`}
            className="w-full h-full object-cover contrast-110 brightness-75 transition-all duration-700"
          />
          {/* Overlay text */}
          <div className="absolute bottom-0 left-0 p-8 bg-gradient-to-t from-black to-transparent w-full">
            <span className="text-[11px] mono text-[#FFFF00] font-black uppercase tracking-[0.3em] border-l-4 border-[#FFFF00] pl-3">
              DATA ARCHIVE // RECORD_{idx + 1}
            </span>
            <h4 className="text-4xl font-black italic tracking-tighter text-white uppercase mt-2">
              SECTOR_{102 + idx}_GRID_SYNC
            </h4>
          </div>
        </div>
      ))}

      {/* Navigation Indicators */}
      <div className="absolute top-6 right-6 flex flex-col space-y-3">
        {CAROUSEL_IMAGES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-1.5 transition-all duration-500 ${
              idx === currentIndex ? 'h-10 bg-white' : 'h-3 bg-white/20'
            }`}
          />
        ))}
      </div>

      {/* Corner UI elements */}
      <div className="absolute top-0 left-0 p-6">
        <div className="w-10 h-10 border-t-2 border-l-2 border-white opacity-40"></div>
      </div>
      <div className="absolute bottom-0 right-0 p-6">
        <div className="w-10 h-10 border-b-2 border-r-2 border-white opacity-40"></div>
      </div>
    </div>
  );
};

export default ImageCarousel;
