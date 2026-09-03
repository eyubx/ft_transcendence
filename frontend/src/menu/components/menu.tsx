import "@/index.css";
import Navbar from "@/menu/components/navbar";
import Adds from "./adds";
import Food from "./food";
import { useState, useEffect } from "react";
// import Choices from "./choices";

function Categories() {
  const [data, setData] = useState([])
  useEffect(() => {
    fetch('/cuisines.json').then((data) => data.json()).then((json) => { setData(json) });
  }, []);
  return (
    <div className=" rounded-2xl bg-white  p-2  ">
      <h1 className="font-bold  text-3xl">Menu</h1>
      <div className=" font-bold text-2xl grid gap-3 pt-6">
        {
          data.map(c =>
              <button className=" p-2 border-1 rounded-xl">{c.image}{c.title}</button>
          )
        }
      </div>

    </div>
  );
}

function Choices() {
  const [selectedId, setSelectedId] = useState(1)
  const [food, setFood] = useState([])

  const sId = (i) => {
    setSelectedId(i);
  };
  useEffect(() => {
    fetch('/foods.json').then((food) => food.json()).then((json) => { setFood(json) });
  }, []);
  const selectedFoods = food.filter((food) => food.cuisineId === selectedId);
  return (
    <div className="p-1 grid gap-3 xl:grid-cols-4 md:grid-cols-3 sm:grid-cols-1 bg-amber-50">
      {
        selectedFoods.map(c =>
          <div className="bg-white gap-1 p-3 flex flex-col w-full items-center rounded-2xl ">
            <img src={c.image} alt={c.name} className="w-40 h-40  object-cover " />
            <h1 className="text-xl font-extrabold">{c.name}</h1>
            <p className="text-sm">{c.description}</p>
            <div className="flex justify-between w-full   text-2xl font-bold">
              <h1>{c.price}MAD</h1>
              <button className="bg-amber-600  px-2 rounded-full ">+</button>
            </div>
          </div>
        )
      }
    </div>
  );
}

function Cart() {
  return (
    <div className="border p-4 bg-amber-50">
      <div className="">
        <div >
          <h1 className="text-2xl font-bold">Your Order</h1>
          <h5>table 12</h5>
        </div>
        <button className="px-3 font-bold text-3xl border-1 rounded-full">x</button>
      </div>
      <div className="border-1 flex">
        your order
      </div>
      <div>
        <div className="flex justify-between">
          <h1>Total</h1>
          <h1>10.00MAD</h1>
        </div>
        <button className="">submit my order</button>
      </div>
    </div>
  );
}
export function Menu() {
  return (
    <>
    <div className="w-full h-full bg-amber-50">
      <Navbar />
      <Adds />
      <div className="flex  m-6 border-1 rounded-2xl">
        <Categories />
        <Choices />
        <Cart />
      </div>
    </div>
    </>
  );
}
