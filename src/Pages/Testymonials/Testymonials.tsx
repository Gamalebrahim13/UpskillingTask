import React from "react";
import avatar1 from "../../assets/images/images.jpeg";

interface Testimonial {
  name: string;
  text: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Courtney Henry",
    text:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...",
    avatar: avatar1,
  },
  {
    name: "Courtney Henry",
    text:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...",
    avatar: avatar1,
  },
  {
    name: "Courtney Henry",
    text:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...",
    avatar: avatar1,
  },
  {
    name: "Courtney Henry",
    text:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...",
    avatar: avatar1,
  },
];

const Testimonials = () => {
  return (
    <section className="py-12 md:py-16 bg-gray-50">

      {/* TITLE */}
      <h2
        className="text-center text-4xl sm:text-5xl md:text-6xl font-bold mb-10 md:mb-12"
        style={{ color: "#6D91EE" }}
      >
        Testimonials
      </h2>

      {/* GRID */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">

        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-4 sm:p-5 md:p-6 shadow-md flex gap-3 sm:gap-4 items-start hover:shadow-xl transition"
          >

            {/* AVATAR */}
            <img
              src={item.avatar}
              alt={item.name}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover flex-shrink-0 border-2 border-[#6D91EE]"
            />

            {/* CONTENT */}
            <div className="flex-1">

              <h3
                className="text-base sm:text-lg font-semibold mb-2"
                style={{ color: "#6D91EE" }}
              >
                {item.name}
              </h3>

              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3">
                {item.text}
              </p>

              {/* STARS */}
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-[#6D91EE] text-base sm:text-lg">
                    ★
                  </span>
                ))}
              </div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Testimonials;