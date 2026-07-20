import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaStar, FaRegStar } from "react-icons/fa";

const Information = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state;

  if (!product) {
    return <h1 className="text-center text-2xl mt-10">No Product Found</h1>;
  }

  return (
    <section className="min-h-screen bg-gray-100 flex justify-center items-center p-10">
      <div className="bg-white  rounded-lg p-8 flex gap-10 w-[900px]">

       
        <div className="w-1/2 flex justify-center items-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-72 h-72 object-contain"
          />
        </div>

        
        <div className="w-1/2 flex flex-col gap-4">

          <h1 className="text-2xl font-bold">
            {product.title}
          </h1>

          <h2 className="text-3xl text-green-600 font-bold">
            ₹ {product.price}
          </h2>

          <p className="text-gray-700">
            {product.description}
          </p>

         
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((item) =>
              item <= Math.round(product.rating.rate) ? (
                <FaStar
                  key={item}
                  className="text-yellow-500 text-xl"
                />
              ) : (
                <FaRegStar
                  key={item}
                  className="text-gray-400 text-xl"
                />
              )
            )}

            <span className="font-semibold">
              {product.rating.rate}/5
            </span>
          </div>

          <p className="text-gray-600">
            {product.rating.count} Ratings
          </p>

         <div className="flex justify-between">
             <button
            onClick={() => navigate(-1)}
            className="rounded-lg  w-[92px] border border-amber-400 bg-blue-200 text-center"
          >
            Back
          </button>

          <button  className="rounded-lg p-2 border border-amber-400 bg-blue-200 text-center">
            Add to Cart
          </button>
         </div>

        </div>

      </div>
    </section>
  );
};

export default Information;