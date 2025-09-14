"use client";
import Image from "next/image";
import webinars from "../data/webinars.json";

export default function UpcomingWebinar() {
  return (
    <section className="px-6 py-12 bg-gray-50">
      <div className="grid md:grid-cols-2 gap-6">
        {webinars.slice(0, 1).map((webinar) => (
          <div
            key={webinar.id}
            className="bg-white rounded-lg overflow-hidden shadow-lg flex"
          >
            <div className="relative w-70 h-auto flex-shrink-0">
              <Image
                src={webinar.image_url}
                alt={webinar.title}
                fill
                className="object-cover"
                loading="lazy"
              />
            </div>

            <div className="flex flex-col flex-1">
              <div className="flex-1 bg-white p-4 flex items-center">
                <h3 className="text-lg font-semibold text-purple-700 leading-snug">
                  {webinar.title}
                </h3>
              </div>

              <div className="flex-1 bg-purple-600 p-4 flex flex-col justify-between">
                <p className="text-white text-sm mb-3">
                  by <span className="font-medium">{webinar.speaker}</span>
                </p>
                <button className="bg-white text-purple-600 px-6 py-2 font-semibold rounded-full hover:bg-gray-100 transition self-start">
                  SIGN UP NOW
                </button>
              </div>
            </div>
          </div>
        ))}

        <div>
          <h2 className="text-2xl font-bold mb-4 text-black">AI fluencers</h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg overflow-hidden p-6 text-white flex flex-col">
              <div className="relative flex justify-center items-center mb-6">
                <div className="w-52 h-52 rounded-full border-[20px] border-purple-400 border-b-transparent rotate-45 flex items-center justify-center">
                  <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-white -rotate-45">
                    <Image
                      src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
                      alt="Tom Gribbin"
                      width={144}
                      height={144}
                      className="object-cover w-full h-full"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <div className="text-left">
                <span className="bg-white text-purple-700 text-xs px-3 py-1 rounded-full font-semibold mb-3 inline-block">
                  AI fluencer
                </span>
                <h4 className="font-bold text-lg">Tom Gribbin</h4>
                <p className="text-sm opacity-90">Co-founder, Planet League</p>
              </div>
            </div>

            {[1, 2, 3].map((id) => (
              <div
                key={id}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg p-4 text-white flex flex-col items-center"
              >
                <div className="w-24 h-24 rounded-full border-[8px] border-purple-400 border-b-transparent border-l-transparent rotate-45 flex items-center justify-center mb-2">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white -rotate-45">
                    <Image
                      src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
                      alt="Tom Gribbin"
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                      loading="lazy"
                    />
                  </div>
                </div>
                <p className="text-xs font-medium text-center">Tom Gribbin</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col md:flex-row rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white flex-1 p-10 flex flex-col items-center justify-center text-center">
          <p className="text-lg font-semibold mb-4 leading-relaxed">
            Have a case study to share? <br /> Know an AL fluencer or want to
            write for us?
          </p>
          <button className="bg-white text-purple-700 px-6 py-2 rounded-md font-semibold hover:bg-gray-100 transition">
            CONNECT WITH US
          </button>
        </div>

        <div className="relative flex-1 h-64 md:h-auto">
          <Image
            src="https://images.unsplash.com/photo-1572730886943-08caa541e551?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0"
            alt="Aluminium"
            fill
            className="object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
