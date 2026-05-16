
import React, { useState } from "react";
import { menu_list } from "../assets/assets";



const ExploreMenu = ({ category, setCategory }) => {


  return (
    <div className="p-6 scroll-smooth" id="explore-menu">

      {/* Heading */}
      <h2 className="text-3xl font-medium my-1 lg:text-4xl">
        Explore our menu
      </h2>

      {/* Paragraph */}
      <p className="text-gray-600 my-2 lg:text-xl ">
      Confused what to eat? We got you 😎🍔
      </p>

      {/* Cards Container */}
      <div className="flex overflow-x-auto gap-5 [&::-webkit-scrollbar]:hidden">

        {/* Map starts here */}
        {menu_list.map((item) => (
          
          <div 
            key={item.id}
            
            // click catogries
            onClick={() => setCategory(item.menu_name)} 
            className={`my-5 min-w-30 lg:min-w-40 lg:min-h-40 rounded-3xl shadow p-3 text-center cursor-pointer 
            ${category === item.menu_name ? "border-2 border-orange-500" : "bg-white"} 
            `}
            
          >         
            
            <img 
              src={item.menu_image} 
              alt={item.menu_name} 
              className="w-full h-20 object-contain rounded-lg"
            />
            
            <h3 className="mt-4 text-gray-600 text-sm lg:text-lg font-medium cursor-pointer">
              {item.menu_name}
            </h3>
        

          </div>

        ))}

      </div>

      <hr className="mx-10 h-0.5 bg-gray-300 border-none" />

    </div>
  );
};

export default ExploreMenu;