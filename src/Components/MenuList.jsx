import { Menu_list } from "../assets/index";
import React from "react";

function MenuList({ catagory, setCatagory }) {
  return (
    <div className="max-w-7xl mx-auto mt-10">
      <h1 className="text-3xl text-center md:text-5xl font-bold mb-4">
        Explore{" "}
        <span className="bg-gradient-to-r from-red-700 via-red-500/90 to-orange-300 bg-clip-text text-transparent">
          Our Menu
        </span>
      </h1>
      <div className="flex justify-center flex-wrap gap-8 my-15 text-center">
        {Menu_list.map((item, i) => (
          <div
            onClick={() =>
              setCatagory((prev) =>
                prev === item.MenuName ? "All" : item.MenuName
              )
            }
            key={i}
            className={`h-[100px] w-[100px] ${catagory===item.MenuName?" border-4 border-red-600 transition ":""} rounded-full mx-2`}
          >
            <img src={item.MenuImage} alt="" />
            <p className="mt-2 text-lg font-semibold">{item.MenuName}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MenuList;
