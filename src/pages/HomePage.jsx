import React, { useEffect, useState } from "react";
import heroImage from "../assets/homepage.png";
import { Search, Star, Map, Compass } from "lucide-react";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [position, setPosition] = useState({ x: "50%", y: "50%" });
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : true
  );
  const SPOTLIGHT_RADIUS_PX = 150;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleMouseMove = (e) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPosition({ x: `${x}%`, y: `${y}%` });
  };

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      {/* CHANGED LINE: 
        - 'w-screen left-1/2 -translate-x-1/2' makes the section full-width.
        - '-mt-6' adds a negative top margin to remove the gap above the image.
      */}
      <section
        className="relative w-screen left-1/2 -translate-x-1/2 h-screen -mt-6 overflow-hidden bg-black"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setPosition({ x: "50%", y: "50%" })}
      >
        {isMobile ? (
          <img
            src={heroImage}
            alt="Travel background"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <>
            {/* Blurred background */}
            <div className="absolute inset-0 overflow-hidden">
              <div
                className="absolute -inset-[80px] bg-center bg-cover blur-[18px] brightness-75 scale-110"
                style={{ backgroundImage: `url(${heroImage})` }}
              />

              {/* Procedural noise texture overlay */}
              <div
                className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage: `
                    repeating-radial-gradient(circle at 0 0, rgba(255,255,255,0.05) 0, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 100%),
                    repeating-radial-gradient(circle at 100% 100%, rgba(0,0,0,0.05) 0, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 100%)
                  `,
                  backgroundSize: "3px 3px, 3px 3px",
                }}
              />
            </div>

            {/* Sharp image with spotlight effect */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                WebkitMaskImage: `radial-gradient(circle ${SPOTLIGHT_RADIUS_PX}px at ${position.x} ${position.y}, #000 78%, transparent 100%)`,
                WebkitMaskRepeat: "no-repeat",
                maskImage: `radial-gradient(circle ${SPOTLIGHT_RADIUS_PX}px at ${position.x} ${position.y}, #000 78%, transparent 100%)`,
                maskRepeat: "no-repeat",
              }}
            >
              <div
                className="absolute -inset-[80px] bg-center bg-cover transform-gpu"
                style={{ backgroundImage: `url(${heroImage})` }}
              />
            </div>
          </>
        )}

        {/* Content over hero */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center text-white h-full px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
            Discover Your Next Adventure
          </h1>
          <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
            Book hotels, explore places, taste cuisines, and find the best rides — all in one place with TravelHub.
          </p>
          <div className="mt-8 flex justify-center">
            <input
              type="text"
              placeholder="Search destinations..."
              className="w-64 sm:w-80 px-4 py-3 rounded-l-lg text-gray-900 focus:outline-none"
            />
            <button className="bg-yellow-400 px-6 py-3 rounded-r-lg text-gray-900 font-semibold hover:bg-yellow-300 transition">
              <Search className="inline-block w-5 h-5 mr-1" />
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
            {/* Quick Links */}
      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">Why Choose TravelHub?</h2>
          <div className="grid gap-10 md:grid-cols-3">
            <div className="bg-gray-50 p-8 rounded-xl shadow hover:shadow-lg transition">
              <Star className="h-10 w-10 text-yellow-500 mx-auto mb-4" />
              <h3 className="font-semibold text-xl mb-2">Top Rated Hotels</h3>
              <p>Book from the best hotels with trusted reviews and ratings.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl shadow hover:shadow-lg transition">
              <Map className="h-10 w-10 text-green-500 mx-auto mb-4" />
              <h3 className="font-semibold text-xl mb-2">Explore Places</h3>
              <p>Discover hidden gems, tourist attractions, and unique experiences.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl shadow hover:shadow-lg transition">
              <Compass className="h-10 w-10 text-blue-500 mx-auto mb-4" />
              <h3 className="font-semibold text-xl mb-2">Plan With Ease</h3>
              <p>Our trip wizard helps you create a perfect itinerary effortlessly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
    </div>
  );
};

export default HomePage;

