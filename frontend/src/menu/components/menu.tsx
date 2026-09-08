import "@/index.css";
import Navbar from "@/menu/components/navbar";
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
    <div className="flex flex-col gap-4">
      {
        data.map(c =>
          <button className=" bg-amber-100" key={c.id} value={c.id}>{c.image}{c.title}</button>
        )
      }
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
  );
}

export function Menu() {
  return (
    <div className="flex w-full  bg-amber-50">
      <div className="bg-gray-200 flex flex-col md:60 lg:w-90 gap-12 p-10">
        <h1 className="text-3xl font-bold ">
          Orde<span className="text-orange-600">x</span>
        </h1>

        <h2 >Menu</h2>
        <Categories />
      </div>
      <div className="flex-1">
        <Navbar />
        <Choices />
      </div>
      {/* <Cart /> */}
    </div>
  );
}
