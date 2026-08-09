import { useState, useEffect } from "react";

interface p {
  img: string;
  name: string;
  price: string;
  discription: string;
}
export function TypeOfCuisine(obj: p) {
  return (
    <div className=" bg-[url(`${obj.img}`)] bg-no-repeat bg-cover bg-center">
      <p className="">mal limag mabatch tkhdm walakin rnsawb mha db</p>
    </div>
  );
}

function Choices() {
  const [cuisines, setCuisines] = useState([]);

  useEffect(() => {
    fetch("/cuisines.json")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => setCuisines(data))
      .catch((err) => console.error("Failed to load cuisines:", err));
  }, []);

  return (
    <div className="grid grid-cols-2 gap-2 p-2 h-full w-2/3 border-1 rounded-2xl">
      {cuisines.map((cuisine) => (
        <button
          key={cuisine.id}
          className="relative overflow-hidden rounded-xl flex  items-center justify-center aspect-video group transition-transform active:scale-95"
        >
          <div
            style={{ backgroundImage: `url(${cuisine.image})` }}
            className="absolute inset-0 bg-cover bg-center brightness-50 transition-all duration-300 group-hover:brightness-70 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-white/5 backdrop-blur-[1px]" />
          <h1 className="relative z-10 font-black text-5xl p-10 tracking-wide text-transparent bg-clip-text bg-gradient-to-b from-white via-white/70 to-white/30 drop-shadow-[0_4px_12px_rgba(255,255,255,0.25)] select-none">
            {cuisine.title}
          </h1>
        </button>
      ))}
    </div>
  );
}
export function Cart() {
  return (
    <div className="bg-amber-500 border-1 p-4 rounded-2xl  w-1/3 justify-center">
      <div className="flex font-bold text-2xl text-white  justify-center gap-8 bg-amber-200">
        <button className="hover:bg-gray-600 p-4 bg-gray-500 rounded-full">
          Take Away
        </button>
            <button className="hover:bg-gray-600 p-4 bg-gray-500 rounded-full">
            Dine in
            </button>
        </div>
        <h1 className="font-bold p-3 text-2xl">My Orders</h1>
        <div>
            <img src="/pizza.jpeg" alt="" className="w-20" />
            <div className="flex gap-2">
            <button>-</button>
            <p>0</p>
            <button>+</button>
            </div>
      </div>
      <div>
        <div className="flex justify-between">
          <h2 className="font-bold text-2xl">Total Amount</h2>
          <p className="font-bold text-2xl">prcie</p>
        </div>
        <button className="p-2 text-2xl font-bold bg-amber-600 w-full rounded-full">
          Order
        </button>
      </div>
    </div>
  );
}
export default function Body() {
  return (
    <div className="flex justify-between gap-2  rounded-xl mx-6">
      <Choices />
      <Cart />
    </div>
  );
}
