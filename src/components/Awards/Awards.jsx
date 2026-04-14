import React from "react";
import { useEffect } from "react";

import img1 from "../../assets/img.avif";
import img2 from "../../assets/Communication_Arts_logo_svg.avif";
import img3 from "../../assets/565edd_0c8db8b0cde74a5e9f4cc436689a1a9e~mv2.avif";
import img4 from "../../assets/The_Clio_Awards_logo_edited.avif";
import img5 from "../../assets/The_One_Show-logo_black.avif";
import img6 from "../../assets/209_webbyawards.avif";
import img7 from "../../assets/images.avif";
import img8 from "../../assets/Epica_Logo_black_newtagline_33577baba8.avif";

const awards = [
  {
    id: 1,
    title: "New York Festivals – Finalist",
    description: "Recognized On A Global Stage For Creative Excellence Across Platforms",
    align: "left",
    image: img1,
  },
  {
    id: 2,
    title: "Communication Arts – Winner",
    description:
      "Honors The Finest In Visual Communications: A Benchmark Of Design And Advertising Craft.",
    align: "right",
    image: img2,
  },
  {
    id: 3,
    title: "LIA Awards",
    description:
      "Celebrates World-Class Creativity And Innovation In Advertising, Design, And Technology",
    align: "left",
    image: img3,
  },
  {
    id: 4,
    title: "Clio Awards - Silver",
    description: "Recognized for excellence in advertising: one of the industry's most prestigious accolades",
    align: "right",
    image: img4,
  },
  {
    id: 5,
    title: "One Show – Finalist",
    description: "Celebrated for outstanding creative work in advertising and design",
    align: "left",
    image: img5,
  },
  {
    id: 6,
    title: "Webby Awards – Honoree",
    description:
      "Celebrates Excellence In Digital Creativity And Web Content.",
    align: "right",
    image: img6,
  },
  {
    id: 7,
    title: "FWA - Site Of The Day",
    description:
      "Awarded For Cutting-Edge Digital Design That Pushes Interactive Boundaries",
    align: "left",
    image: img7,
  },
  {
    id: 8,
    title: "Epica Awards - Bronze",
    description:
      "An international creative award judged by journalists, honoring excellence in communication",
    align: "right",
    image: img8,
  },
];




const Awards = () => {


  return (
    <section className="relative bg-[#f4f2f1] py-24  cursor-custom cursor-fancy"  >
      {/* Heading */}
      <div className="text-center  mb-28 ">
        <h2 className="text-6xl md:text-[12rem] font-bold text-[#8A8785] ">
          Awards
        </h2>
      </div>

      {/* Timeline Line */}
      <div className="absolute left-1/2 top-96 bottom-0 w-[1px] bg-gray-300 -translate-x-1/2 hidden md:block"></div>
      <span className=" left-1/2 top-1/2 h-[5px] w-[25px] bg-[#8A8785] -translate-x-1/2 hidden md:block sticky"></span>

      <div className="container mx-auto px-6 ">
        {awards.map((award) => (
          <div
            key={award.id}
            className={`relative flex flex-col md:flex-row items-center ${award.align === "left"
              ? "md:justify-start"
              : "md:justify-end"
              }`}
          >
            {/* Card */}

            {/* Award Card */}
            <div
              className={` scroll
                  ${award.align === "left"
                  ? "left-card md:ml-28 bg-[#d9cdc6] left"
                  : "right-card md:mr-28 bg-[#ded8d3] right"
                }
                  w-full md:w-[250px] rounded-lg p-4 shadow-md
                    transition-all duration-700 ease-out
                 `}
            >

              {/* Logo Container */}
              <div className="bg-white rounded-xl w-fit flex items-center justify-center mb-6">
                <img
                  src={award.image}
                  alt={award.title}
                  className=" object-contain rounded-lg"
                />
              </div>

              {/* Title */}
              <h3 className="text-[18px] font-semibold text-black leading-snug mb-3">
                {award.title}
              </h3>

              {/* Description */}
              {award.description && (
                <p className="text-[18px]  leading-none ">
                  {award.description}
                </p>
              )}
            </div>


          </div>
        ))}
      </div>
    </section>
  );
};

export default Awards;