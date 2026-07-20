import React from "react";

const HomeSearch = ({ search, setSearch ,setCategory}) => {


  return (
    <div>
      <form>
        <h1 className="font-bold flex justify-center items-center">
          Use search bar to make your Online Shopping easy
        </h1>

        <div className="flex justify-center items-center">
          <input
            type="search"
            placeholder="Enter the Product Name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-black w-[300px] p-2 rounded"
          />
        </div>

        <div className="flex justify-center gap-3 mt-4">
          <button type="button" onClick={()=>setCategory("men's clothing")} className="rounded-lg p-2 border border-amber-400 bg-blue-200">Men</button>
          <button type="button" onClick={()=>setCategory("women's clothing")} className="rounded-lg p-2 border border-amber-400 bg-blue-200">Women</button>
          <button type="button" onClick={()=>setCategory("jewelery")} className="rounded-lg p-2 border border-amber-400 bg-blue-200">Jewellery</button>
          <button type="button" onClick={()=>setCategory("electronics")} className="rounded-lg p-2 border border-amber-400 bg-blue-200">Electronics</button>
        </div>
      </form>
    </div>
  );
};

export default HomeSearch;