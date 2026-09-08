import "@/index.css";
import Navbar from "@/menu/components/navbar";
import Adds from "./adds";
import { useState, useEffect } from "react";



function Categories() {
  const [data, setData] = useState([])


  useEffect(() => {
    fetch("/cuisines.json")
      .then((data) => data.json())
      .then((json) => {
        setData(json);
      });
  }, []);
  return (
    <div className="m-6 p-4 bg-white  flex items-center justify-center  rounded-2xl">
      <ul className="grid   gap-3 place-items-center w-full ">

      {
        data.map(c =>
          <li className="rounded-full bg-[#F54E1E] p-5 w-full flex items-center justify-center gap-4 text-2xl font-bold text-white  hover:bg-[#E54C20]" key={c.id} value={c.id}>{c.image}{c.title}</li>
        )
      }
      </ul>
    </div>
  );
}

function Choices() {
  const [selectedId, setSelectedId] = useState(1);
  const [food, setFood] = useState([]);

  const sId = (i) => {
    setSelectedId(i);
  };
  useEffect(() => {
    fetch("/foods.json")
      .then((food) => food.json())
      .then((json) => {
        setFood(json);
      });
  }, []);
  const selectedFoods = food.filter((food) => food.cuisineId === selectedId);
  return (
    <div className="col-span-8 ">

      <div className="p-1 grid  gap-3 xl:grid-cols-4 rounded-2xl lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 bg-amber-50">
        {selectedFoods.map((c) => (
          <div className="bg-white gap-3 p-3 flex flex-col w-full items-center rounded-2xl ">
            <img
              src={c.image}
              alt={c.name}
              className="w-40 h-40   object-cover "
            />
            <h1 className="text-xl font-extrabold">{c.name}</h1>
            <p className="text-lg m-auto ">{c.description}</p>
            <div className="flex justify-between w-full">
              <h1>{c.price}MAD</h1>
              <button className="bg-amber-600  px-2 rounded-full ">Add to cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Menu() {
  return (
      <div className="w-full h-full bg-amber-50">
        <Navbar />
        <Adds />
        <Categories />
          {/* <Choices /> */}
          {/* <Cart /> */}
      </div>
  );
}
