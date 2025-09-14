"use client";
import { useEffect, useState } from "react";

const alInAllSlides = [
  { id: 1, description: "Explore further. Sail smarter. Cruise stronger." },
  { id: 2, description: "Lightweight future: AL in every industry." },
  { id: 3, description: "From design to durability – Aluminium everywhere." },
];

const jobs = [
  { id: 1, title: "Operations Manager", location: "Delhi", exp: "3 yrs exp" },
  { id: 2, title: "Production Engineer", location: "Mumbai", exp: "2 yrs exp" },
  { id: 3, title: "Quality Analyst", location: "Pune", exp: "5 yrs exp" },
];

export default function ThreeCardsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % alInAllSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="w-full py-12 bg-gray-50 hidden">
        <div className="max-w-auto mx-auto px-4">
          <div className="hidden md:grid grid-cols-3 gap-6">
            <div className="bg-green-500 text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition">
              <h3 className="text-2xl font-bold mb-2">Word of the day</h3>
              <p className="text-sm leading-relaxed">
                Castehouse – It is an area where molten aluminium is cast...
              </p>
            </div>

            <div className="relative bg-blue-600 text-white rounded-xl p-6 h-64 flex flex-col justify-between shadow-lg hover:shadow-xl transition">
              <div className="flex flex-col justify-center flex-1">
                <h3 className="text-2xl font-bold mb-2">AL in All</h3>
                <p className="text-sm leading-relaxed">
                  {alInAllSlides[current].description}
                </p>
              </div>
              <div className="flex justify-center space-x-2 mt-4">
                {alInAllSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`h-3 w-3 rounded-full transition-colors ${
                      index === current ? "bg-white" : "bg-white/50"
                    }`}
                  ></button>
                ))}
              </div>
            </div>

            <div className="bg-sky-400 text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition flex flex-col">
              <h3 className="text-2xl font-bold mb-4">
                Aluminium jobs of the week
              </h3>
              <div className="space-y-3">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white/20 rounded-md p-3 hover:bg-white/30 transition"
                  >
                    <p className="font-semibold">{job.title}</p>
                    <p className="text-sm">
                      {job.location} • {job.exp}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:hidden space-y-6">
            <div className="bg-green-500 text-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-2">Word of the day</h3>
              <p className="text-sm leading-relaxed">
                Castehouse – It is an area where molten aluminium is cast...
              </p>
            </div>

            <div className="relative bg-blue-600 text-white rounded-xl p-6 h-60 flex flex-col justify-between shadow-md">
              <div className="flex flex-col justify-center flex-1">
                <h3 className="text-xl font-bold mb-2">AL in All</h3>
                <p className="text-sm leading-relaxed">
                  {alInAllSlides[current].description}
                </p>
              </div>
              <div className="flex justify-center space-x-2 mt-4">
                {alInAllSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`h-2.5 w-2.5 rounded-full ${
                      index === current ? "bg-white" : "bg-white/50"
                    }`}
                  ></button>
                ))}
              </div>
            </div>

            <div className="bg-sky-400 text-white rounded-xl p-6 shadow-md flex flex-col">
              <h3 className="text-xl font-bold mb-4">
                Aluminium jobs of the week
              </h3>
              <div className="space-y-3">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white/20 rounded-md p-3 hover:bg-white/30 transition"
                  >
                    <p className="font-semibold">{job.title}</p>
                    <p className="text-sm">
                      {job.location} • {job.exp}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className=" bg-white text-black flex flex-col md:flex-row gap-6 items-stretch mb-5 px-4">
        <div className="flex-1 flex flex-col">
          <h2 className="font-bold text-xl mb-4">Word of the day</h2>
          <div className="relative bg-green-500 text-white p-8 flex-1 overflow-hidden">
            <div className="absolute inset-0">
              <div className="w-[150%] h-full bg-gradient-to-b from-green-700/70 to-green-400/50 rounded-full -left-1/3 top-0 absolute"></div>
            </div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex justify-between text-sm mb-6">
                <span className="uppercase tracking-wide">
                  Word of <br /> the Day
                </span>
                <span>01</span>
              </div>
              <div className="mt-8 ml-15">
                <h3 className="text-2xl font-bold mb-1">Castehouse</h3>
                <p className="italic mb-4">/ka • st • haus/</p>
                <p className="text-sm leading-relaxed">
                  It is an area where molten aluminium is cast into various
                  shapes, acting as an important link between primary production
                  and downstream manufacturing processes.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <h2 className="font-bold text-xl mb-4">AL in All</h2>

          <div
            className="relative bg-blue-900 text-white flex-1 overflow-hidden flex items-center justify-center rounded-xl 
                  w-[150%] -ml-[25%] md:w-full md:ml-0"
          >
            <div className="absolute inset-0">
              <div className="absolute right-0 top-0 w-[150%] h-full bg-blue-800 rounded-full transform rotate-12"></div>
            </div>
            <div className="absolute w-96 h-96 bg-blue-800 rounded-full"></div>
            <div className="absolute w-72 h-72 bg-blue-900 rounded-full"></div>
            <div className="absolute w-56 h-56 bg-blue-950 rounded-full"></div>

            <div className="relative z-10 text-center px-6 md:px-4">
              <span className="bg-white text-black text-xs px-3 py-1 rounded-full">
                AL IN ALL
              </span>
              <h3 className="mt-8 text-2xl font-bold leading-snug whitespace-pre-line">
                {alInAllSlides[current].description}
              </h3>
            </div>

            <div className="absolute bottom-6 flex space-x-2">
              {alInAllSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-3 h-3 rounded-full transition ${
                    index === current ? "bg-white" : "bg-white/50"
                  }`}
                ></button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <h2 className="font-bold text-xl mb-4">Aluminium jobs of the week</h2>
          <div className="flex-1 flex flex-col space-y-4">
            <div className="bg-sky-400 text-white flex justify-between items-center p-6">
              <div>
                <h3 className="font-bold text-lg">Operations Manager</h3>
                <div className="mt-2 space-y-1">
                  <p className="flex items-center gap-2">
                    📍 <span>Delhi</span>
                  </p>
                  <p className="flex items-center gap-2">
                    💻 <span>3 yrs exp</span>
                  </p>
                </div>
              </div>
              <div className="w-20 h-16 bg-white rounded-md flex items-center justify-center text-sky-500">
                👩‍💻
              </div>
            </div>
            <div className="bg-sky-400 text-white flex justify-between items-center p-6">
              <div>
                <h3 className="font-bold text-lg">Operations Manager</h3>
                <div className="mt-2 space-y-1">
                  <p className="flex items-center gap-2">
                    📍 <span>Delhi</span>
                  </p>
                  <p className="flex items-center gap-2">
                    💻 <span>3 yrs exp</span>
                  </p>
                </div>
              </div>
              <div className="w-20 h-16 bg-white rounded-md flex items-center justify-center text-sky-500">
                👨‍💻
              </div>
            </div>
            <div className="bg-sky-400 text-white flex justify-between items-center p-6">
              <div>
                <h3 className="font-bold text-lg">Operations Manager</h3>
                <div className="mt-2 space-y-1">
                  <p className="flex items-center gap-2">
                    📍 <span>Delhi</span>
                  </p>
                  <p className="flex items-center gap-2">
                    💻 <span>3 yrs exp</span>
                  </p>
                </div>
              </div>
              <div className="w-20 h-16 bg-white rounded-md flex items-center justify-center text-sky-500">
                👩‍💻
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
