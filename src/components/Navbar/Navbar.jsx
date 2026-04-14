import React, { useState } from "react";

const Navbar = () => {
  const [active, setActive] = useState("PROJECTS");

  const navItems = ["HOME", "PROJECTS", "ABOUT", "AWARDS", "CONTACT"];

  return (
    <div className="top-2 z-50 sticky w-full flex justify-center mx-2 py-2 rounded-sm">
      <div className="bg-white/40 backdrop-blur-2xl rounded-full px-6 py-2 flex  md:gap-10 lg:gap-28 lg:mx-4 items-center shadow-inner ">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => setActive(item)}
            className={` relative px-3 md:px-6 py-2 rounded-full text-xl md:text-xl font-bold transition-all duration-300
              ${active === item
                ? " text-[#8A8785]"
                : " hover:text-[#8A8785]"
              }
            `}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Navbar;