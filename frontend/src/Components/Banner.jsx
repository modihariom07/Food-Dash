import React from "react";
import { assets } from "../assets/assets";

export default function Banner() {
  const handleViewMenu = () => {
    const exploreMenu = document.getElementById("explore-menu");
    if (exploreMenu) {
      exploreMenu.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="m-4  rounded-3xl overflow-hidden shadow-lg">
      <div
        className="h-90 w-full bg-cover bg-center relative md:h-120 lg:h-180"
        style={{ backgroundImage: `url(${assets.header_img})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-start text-white">
          <h2
            className="text-4xl font-bold mx-5 lg:text-7xl 
      hover:scale-101 hover:text-orange-500 transition duration-300"
          >
            Order Your Favourite Food Here
          </h2>

          <p className="max-w-xl md:max-w-3xl md:text-2xl lg:max-w-5xl mx-5 mt-7">
            Choose from a diverse menu featuring a delectable array of dishes
            crafted with the finest ingredients and culinary expertise.
          </p>

          <button
            onClick={handleViewMenu}
            className="bg-white text-gray-600 mx-5 mt-10 px-4 py-2 lg:py-4 lg:px-6 rounded-full hover:bg-orange-500 hover:text-white transition"
          >
            View Menu
          </button>
        </div>
      </div>
    </div>
  );
}
