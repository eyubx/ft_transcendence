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
    <div className="col-span-2">
      <div className=" sticky top-19">
        <div className="p-2 text-2xl font-bold border flex flex-col gap-3">
          <h1>Menu</h1>
          {
            data.map(c =>
              <button className="p-3 font-semibold rounded-2xl bg-[#F54E1E] text-white  hover:bg-[#E54C20] font-mono" key={c.id} value={c.id}>{c.image}{c.title}</button>
            )
          }
        </div>
      </div>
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

      <div className="p-1 grid  gap-3 xl:grid-cols-4 rounded-2xl lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-1 bg-amber-50">
        {selectedFoods.map((c) => (
          <div className="bg-white gap-1 p-3 flex flex-col w-full items-center rounded-2xl ">
            <img
              src={c.image}
              alt={c.name}
              className="w-40 h-40   object-cover "
            />
            <h1 className="text-xl font-extrabold">{c.name}</h1>
            <p className="text-sm">{c.description}</p>
            <div className="flex justify-between w-full text-2xl font-bold">
              <h1>{c.price}MAD</h1>
              <button className="bg-amber-600  px-2 rounded-full ">+</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Menu() {
  return (
    <>
      <div className="w-full bg-amber-50">
        <Navbar />
        <Adds />
        <div className="grid grid-cols-10  m-6 border rounded-2xl">
          <Categories />
          <Choices />
          {/* <Cart /> */}
        </div>
      </div>
    </>
  );
}
