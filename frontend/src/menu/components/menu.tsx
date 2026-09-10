import "@/index.css";
import Navbar from "@/menu/components/navbar";
import { useState, useEffect } from "react";

function Categories({ selectedId, onSelect }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/cuisines.json")
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  return (
    <div className="flex flex-col">
      {data.map((c) => (
        <div
          key={c.id}
          onClick={() => onSelect(c.id)}
          className={`p-6 font-semibold text-3xl cursor-pointer transition-colors ${
            selectedId === c.id
              ? "bg-orange-600 text-white"
              : "hover:bg-orange-100"
          }`}
        >
          {c.image} {c.title}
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
    <div className="p-4 grid gap-4 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 bg-orange-50 rounded-2xl">
      {selectedFoods.map((c) => (
        <div
  key={c.id}
  className="bg-white gap-3 p-3 flex flex-col w-full h-full items-center rounded-2xl shadow-sm"
>
  <img
    src={c.image}
    alt={c.name}
    className="w-40 h-40 object-cover rounded-xl"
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
    <div className="flex w-full bg-orange-50">
      <div className="bg-gray-200 md:60 lg:w-90">
        <div className="sticky w-full flex gap-12 flex-col top-0">
          <div className="space-y-10 p-6">
            <h1 className="text-6xl font-bold">
              Orde<span className="text-orange-600">x</span>
            </h1>
            <h2 className="font-mono text-gray-600 text-2xl">Menu</h2>
          </div>
          <Categories selectedId={selectedId} onSelect={setSelectedId} />
        </div>
      </div>

      <div className="flex-1">
        <Navbar />
        <Choices selectedId={selectedId} />
      </div>
    </div>
  );
}