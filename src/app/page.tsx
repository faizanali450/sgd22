"use client";
import React from "react";

const HomePage = () => {
  return (
    <section className="relative text-center">
      <img
        src="beach.jpg"
        alt="beach.jpg"
        className="rounded-3xl shadow-2xl w-300 max-w-6xl mx-auto"
      />
      <div className="absolute inset-0 bg-black/20 rounded-3xl"></div>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <h2 className="text-5xl font-extrabold text-sky-200 drop-shadow-2xl">
          Explore The Unknown
        </h2>
        <p className="mt-4 text-lg text-white max-w-xl">
          Travel makes you richer with memories ✈️
        </p>
      </div>

      <p className="mt-10 text-lg max-w-2xl mx-auto leading-relaxed">
        Welcome to WanderScape — your dream travel portfolio powered by Next.js 15 and TailwindCSS.
      </p>
    </section>
  );
};

export default HomePage;
