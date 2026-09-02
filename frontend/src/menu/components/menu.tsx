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
    <div className="w-1/8 `  p-4  gap-5">
      <h1 className="font-bold  text-3xl">Menu</h1>
      <div className="text-2xl font-medium flex flex-col gap-5">
        {
          data.map(c =>
            <button className=" p-4 border-1">{c.title}</button>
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
    <div>
      {
        selectedFoods.map(c =>
          <div>
            <h1>{c.name}</h1>
            <p>{c.description}</p>
            <img src={c.image} alt={c.name}/>
          </div>
        )
      }
    </div>
  );
}

function Cart() {
  return (
    <h1>Cart</h1>
  );
}
export function Menu() {
  return (
    <>
      <Navbar />
      <Adds />
      <div className="flex justify-between m-6 border-1 rounded-2xl">
        <Categories />
        <Choices />
        <Cart />
      </div>
    </>
  );
}
