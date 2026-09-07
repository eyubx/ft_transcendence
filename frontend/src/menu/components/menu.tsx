import "@/index.css";
import Navbar from "@/menu/components/navbar";
import Adds from "./adds";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState, useEffect } from "react";

function Categories({ selectedId, setSelectedId }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/cuisines.json")
      .then((data) => data.json())
      .then((json) => {
        setData(json);
      });
  }, []);
  return (
    <div className="p-2 text-2xl font-bold border flex gap-3 justify-center">
      <select
        value={selectedId}
        onChange={(e) => setSelectedId(Number(e.target.value))}
      >
        {data.map((c) => (
          <option className="font-bold" key={c.id} value={c.id}>
            {c.image}
            {c.title}
          </option>
        ))}
      </select>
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
    <div className="md:col-span-5 lg:col-span-6">
      <Categories selectedId={selectedId} setSelectedId={setSelectedId} />
      <div className="p-1 grid  gap-3 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-1 sm:grid-cols-1 bg-amber-50">
        {selectedFoods.map((c) => (
          <div className="bg-white gap-1 p-3 flex flex-col w-full items-center rounded-2xl ">
            <img
              src={c.image}
              alt={c.name}
              className="w-40 h-40  object-cover "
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

function Cart() {
  return (
    <div className="md:col-span-5 lg:col-span-4">
      <div className="sticky top-0  border flex flex-col gap-2  p-4 bg-amber-50">
        <h1 className="text-2xl font-bold">Your Order</h1>
        <div className="text-2xl font-bold">
          <div className="flex border p-3 rounded-2xl justify-between">
            <div className="flex gap-3">
              <img
                src="/images/food/harira.jpeg"
                className="w-15 object-cover"
                alt="l7rira"
              />
              <div>
                <p>name</p>
                <p>price</p>
              </div>
            </div>
            <div className="flex flex-col bg-amber-400 justify-between">
              <DeleteIcon className="text-red-600 ml-auto" />
              <div className=" bg-white flex p-2 gap-2">
                <button className="bg-amber-200 rounded-full px-3">-</button>
                <p>1</p>
                <button className="bg-amber-400 rounded-full px-2">+</button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex border rounded-2xl p-3 font-bold text-xl justify-between">
          <h1>Total</h1>
          <h1>10.00MAD</h1>
        </div>
        <button className="w-full bg-amber-700 rounded-full hover:bg-amber-600 text-white">
          submit my order
        </button>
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
        <div className=" grid grid-cols-10  m-6 border rounded-2xl">
          <Choices />
          <Cart />
        </div>
      </div>
    </>
  );
}
