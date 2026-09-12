import "@/index.css";
import Navbar from "@/menu/components/navbar";
import { useState, useEffect } from "react";

function Categories() {
  const [data, setData] = useState<{ image: string }[]>([]);

  useEffect(() => {
    async function fetchCategories() {
      const res = await fetch("/cuisines.json");
      const json = await res.json();

      setData(json);
    }

    fetchCategories();
  }, []);

  return (
    <div className="p-6 grid w-full gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {data.map((c) => (
        <div
          key={c.id}
          className="relative overflow-hidden rounded-2xl border bg-white  duration-300 hover:scale-105"
        >
          <img
            src={c.image}
            className="w-full h-full object-cover"
            alt={c.title}
          />

          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-linear-to-t from-black/80 to-transparent" />

          <h1 className="absolute bottom-4 left-0 w-full text-center text-3xl font-bold text-white">
            {c.title}
          </h1>
        </div>
      ))}
    </div>
  );
}

function Choices({ selectedId }) {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    fetch("/foods.json")
      .then((res) => res.json())
      .then((json) => setFoods(json));
  }, []);

  const selectedFoods = foods.filter((f) => f.cuisineId === selectedId);

  return (
    <div className="p-4 grid gap-4 xl:grid-cols-4 lg:grid-cols-4 md:grid-cols-4 sm:grid-cols-1 bg-orange-50 rounded-2xl">
      {selectedFoods.map((c) => (
        <div
          key={c.id}
          className="bg-white gap-3 p-3 flex flex-col w-full h-full items-center rounded-2xl shadow-sm"
        >
          <img
            src={c.image}
            alt={c.name}
            className="w-40 h-40 object-cover object-centerr rounded-xl"
          />
          <div className="flex justify-between w-full">
            <h1 className="text-xl font-extrabold">{c.name}</h1>
            <h1>{c.price} MAD</h1>
          </div>
          <p className="text-lg text-center line-clamp-3 flex-1">{c.description}</p>
          <button className="bg-orange-600 hover:bg-orange-700 text-white w-full font-bold p-2 rounded-full transition-colors">
            Add to cart
          </button>
        </div>
      ))}
    </div>
  );
}

export function Menu() {
  const [selectedId, setSelectedId] = useState(1);

  return (
    <div className="flex w-screen h-screen flex-col  bg-orange-50">
      <Navbar />
      {/* <div className="bg-gray-200 md:60 lg:w-90">
        <div className="sticky w-full flex gap-12 flex-col top-0">
          <div className="space-y-10 p-6">
           
            <h2 className="font-mono text-gray-600 text-2xl">Menu</h2>
          </div>
          </div>
          </div> */}
    
      <Categories />
      {/* <Choices selectedId={selectedId} /> */}
    </div>
  );
}