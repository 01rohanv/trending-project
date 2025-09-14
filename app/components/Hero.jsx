"use client";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="w-full bg-white py-12">
      <div className="max-w-3xl mx-auto text-center mb-12 px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          AL Learn
        </h2>
        <p className="mt-4 text-gray-600 max-w-[485px] mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras posuere
          feugiat nisl. Aliquam sollicitudin rutrum nunc, ac fermentum ipsum
          venenatis et.
        </p>
      </div>

      <div className="max-w-auto mx-auto grid md:grid-cols-[1fr_2fr] items-stretch px-4">
        <div className="relative aspect-square w-full">
          <Image
            src="https://images.unsplash.com/photo-1572730886943-08caa541e551?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Hero Image"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col justify-center space-y-6 bg-gradient-to-r from-purple-600 to-purple-700 text-white p-8">
          <span className="bg-transparent text-white text-sm px-4 py-1 rounded-full w-fit border-1">
            COURSE
          </span>
          <h1 className="text-3xl md:text-4xl font-bold leading-snug">
            Aluminium and Other Base Metals: Understanding Risk Management and
            Hedging
          </h1>
          <p className="text-gray-200">by Jorge Eduardo Dyszel</p>

          <div className="inline-flex  rounded-4xl">
            <button className="bg-white text-black px-10 py-3 rounded-3xl font-medium hover:bg-gray-800 relative z-2">
              Join Now
            </button>

            <select className=" bg-gray-400 px-6 py-3  rounded-tr-3xl rounded-br-3xl border-0 text-black relative z-1 -ml-4.5">
              <option>Select your plan</option>
              <option>Basic</option>
              <option>Pro</option>
              <option>Enterprise</option>
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}
