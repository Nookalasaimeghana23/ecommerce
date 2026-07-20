import React, { useEffect, useState } from "react";
import HomeCard from "./HomeCard";
import HomeHero from "./HomeHero";
import HomeSearch from "./HomeSearch";

const Homepage = () => {
  const [state, setState] = useState([]);
  const [search, setSearch] = useState("");
  const [category,setCategory]=useState("All");

  async function fetching() {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();

      setState(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetching();
  }, []);

  const displayData = state.filter((item) =>{
    return(
       item.title.toLowerCase().includes(search.toLowerCase()) &&
       (category === "All" || item.category=== category)
    )
  }
   
  );

  return (
    <section className="min-h-screen">
      <HomeSearch
        search={search}
        setSearch={setSearch}
        setCategory={setCategory}
      />

      <HomeHero />

      <div className="flex flex-wrap gap-6 justify-center mt-6">
        {displayData.map((data) => (
          <HomeCard
            key={data.id}
            product={data}
            value={data.title}
            pic={data.image}
            price={data.price}
          />
        ))}
      </div>
    </section>
  );
};

export default Homepage;