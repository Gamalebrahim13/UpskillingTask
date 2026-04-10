import React from "react";

import service1 from "../../assets/images/Group 535 (1).jpg";
import service2 from "../../assets/images/Group 535.jpg";
import service3 from "../../assets/images/Group 5345.png";

const ServicesPage: React.FC = () => {
  const services = [
    {
      image: service1,
      title: "Cleaning Services",
      description:
        "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Debitis facere, delectus at neque officia soluta consectetur eos veniam pariatur adipisci.",
    },
    {
      image: service2,
      title: "Recycling Services",
      description:
        "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Debitis facere, delectus at neque officia soluta consectetur eos veniam pariatur adipisci.",
    },
    {
      image: service3,
      title: "Waste Management",
      description:
        "Lorem ipsum dummy text from printing and typesetting industry...",
    },
  ];

  return (
    <section className="w-full min-h-screen bg-white py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4">

        {/* TITLE */}
        <h1
          className="text-center text-4xl sm:text-5xl md:text-6xl font-bold mb-10 md:mb-16"
          style={{ color: "#6D91EE" }}
        >
          Services
        </h1>

        {/* CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-[30px] shadow-md hover:shadow-xl transition overflow-hidden"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-[180px] sm:h-[200px] md:h-[220px] object-cover"
              />

              <div className="p-4 md:p-6 text-center">
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 md:mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* BUTTON */}
        <div className="flex justify-center mt-10 md:mt-16">
          <button className="bg-[#6D91EE] hover:bg-blue-600 text-white px-6 md:px-10 py-3 md:py-4 rounded-full text-base md:text-lg shadow-lg transition">
            Help Me
          </button>
        </div>

      </div>
    </section>
  );
};

export default ServicesPage;