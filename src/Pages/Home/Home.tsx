import heroBg from "../../assets/images/hero-bg.png.png";

export default function Hero() {
  return (
    <section
      className="w-full min-h-screen bg-white relative overflow-hidden flex flex-col"
    >
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-no-repeat bg-left md:bg-left bg-contain md:bg-contain opacity-90"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

      {/* TOP LOGO */}
      <div className="absolute top-6 md:top-8 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[#6D91EE] z-20">
        <h3 className="text-2xl sm:text-3xl md:text-5xl font-light text-center leading-tight">
          Round Rock <br />
          <span className="text-sm sm:text-lg md:text-2xl tracking-widest">
            Trush Hauling
          </span>
        </h3>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 flex-1 flex items-center justify-center text-center px-4">
        <div className="max-w-xl w-full">
          
          <span className="inline-block bg-[#6D91EE] text-white px-4 py-1 rounded-full text-sm sm:text-base md:text-xl hover:opacity-90 transition cursor-pointer">
            Experts
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-5xl mt-4 text-gray-500 font-light">
            Lorem
          </h2>

          <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-gray-700 mt-2 leading-tight">
            Lorem lorem
          </h1>

          <p className="text-gray-500 mt-4 text-sm sm:text-base max-w-md mx-auto">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>

          <button className="mt-6 bg-[#6D91EE] text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full text-sm sm:text-base hover:opacity-90 transition">
            Help Me
          </button>

        </div>
      </div>
    </section>
  );
}