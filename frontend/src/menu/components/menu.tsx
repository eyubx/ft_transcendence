import "@/index.css";
import Navbar from "@/menu/components/navbar";
import Adds from "./adds";
import DeleteIcon from '@mui/icons-material/Delete';
import ListIcon from '@mui/icons-material/List';
import Food from "./food";
import { useState, useEffect } from "react";
// import Choices from "./choices";

function Categories() {
  const [data, setData] = useState([])
  useEffect(() => {
    fetch('/cuisines.json').then((data) => data.json()).then((json) => { setData(json) });
  }, []);
  return (
    <>
      <div className="hidden md:block col-span-2 rounded-2xl bg-white  p-2  ">
        <h1 className="font-bold  text-3xl">Menu</h1>
        <div className=" font-bold text-2xl grid gap-3 pt-6">
          {
            data.map(c =>
              <button className=" p-2 border-1 rounded-xl">{c.image}{c.title}</button>
            )
          }
        </div>

        <div className="hidden sm:block">
            <ListIcon/>
            <p>fghj</p>
        </div>
      </div>
    </>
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
    <div className="p-1 grid col-span-6  gap-3 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 bg-amber-50">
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
    <div className="sm:col-span-2 border col-span-2 p-4 bg-amber-50">
      <h1 className="text-2xl font-bold">Your Order</h1>
      <div className="text-2xl font-bold">
        <div className="flex border p-3 rounded-2xl justify-between">
          <div className="flex gap-3">
            <img src="/images/food/harira.jpeg" className="w-10 " alt="l7rira" />
            <div>
              <p>name</p>
              <p>price</p>
            </div>
          </div>
          <div className="flex flex-col bg-amber-400 justify-between">
            <DeleteIcon className="text-red-600 ml-auto" />
            <div className=" bg-white flex gap-2">
              <button>-</button>
              <p>1</p>
              <button>+</button>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="flex font-bold text-xl justify-between">
          <h1>Total</h1>
          <h1>10.00MAD</h1>
        </div>
        <button className="w-full bg-amber-700 rounded-full hover:bg-amber-600 text-white">submit my order</button>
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
        <div className="grid grid-cols-10  m-6 border-1 rounded-2xl">
          <Categories />

          <Choices />
          <Cart />
        </div>
      </div>
    </>
  );
}
