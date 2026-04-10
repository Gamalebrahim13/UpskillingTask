import React from "react";
import bgImage from "../../assets/images/backgroundimg.png";
import aboutImg from "../../assets/images/aboutimg.png";

const About = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center py-10">

      {/* BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* BLUE SHAPE (UNCHANGED) */}
      <div
        className="absolute inset-0 bg-[#6D91EE]"
        style={{
          clipPath: "polygon(55% 0, 100% 0, 100% 100%, 45% 100%)",
        }}
      />

      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-10">

        {/* LEFT */}
        <div className="text-white space-y-5 md:space-y-6">

          <div>
            <h2 className="text-4xl md:text-6xl font-extrabold">
              About Us
            </h2>
            <div className="w-16 md:w-20 h-1 bg-white/80 mt-3 md:mt-4 rounded-full"></div>
          </div>

          <p className="text-white/90 text-base md:text-lg max-w-md leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>

          <img
            src={aboutImg}
            alt="About"
            className="w-full max-w-sm rounded-2xl shadow-2xl"
          />
        </div>

        {/* RIGHT */}
        <div className="text-white space-y-5 md:space-y-6 md:pl-10 flex flex-col">

          <h2 className="text-3xl md:text-5xl font-bold">
            Where We Work
          </h2>

          <p className="text-white/90 text-base md:text-lg max-w-md leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>

          <div className="bg-white/10 backdrop-blur-md p-4 md:p-5 rounded-xl border border-white/20 max-w-sm">
            <p className="text-sm text-white/80">
              Modern UI experience with clean design and performance.
            </p>
          </div>

          <button className="mt-4 md:mt-auto bg-[#eebf4b] text-gray-900 px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition w-fit">
            Help Me
          </button>

        </div>
      </div>
    </section>
  );
};

export default About;