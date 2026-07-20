import React from "react";
import { NavLink } from "react-router-dom";

const HomeCard = ( { product, value, pic, price } ) => {
  return (
    <div className="px-[5px]  py-[15px]">

      <div className=" w-[280px] h-[460px] border-2 rounded-lg p-3  gap-1 flex flex-col justify-center  ">
        <div className="w-full flex justify-center">
          <img src={pic} alt="image" className="w-50 h-48 object-contain" />
        </div>

        <h3 className=" text-lg font-semibold text-center">
          {value}
        </h3>
        <p className=" text-xl font-bold flex justify-center items-center">
          ₹{price}
        </p>
        <h2 className="flex justify-center items-center line-through ">₹{Math.floor(Math.random() * (1000 - 100 + 1)) + price}</h2>
        <div className=" flex justify-between">
          <button className="rounded-lg p-2 border border-amber-400 bg-blue-200">Add to cart</button>
          <NavLink
            to="/Information"
            state={product}
            className="rounded-lg p-2 border border-amber-400 bg-blue-200 text-center"
          >
            View  Info
          </NavLink>
          
        </div>
      </div>
    </div>
  );
};

export default HomeCard;