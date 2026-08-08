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

function Choes() {
  const [cuisines, setCuisines] = useState([]);

  useEffect(() => {
    fetch('/cuisines.json')
      .then((res) => res.json())
      .then((data) => {
        setCuisines(data);
      });
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4">
      {cuisines.map((cuisine) => (
        <div
          key={cuisine.id}
          style={{ backgroundImage: `url(${cuisine.image})` }}
          className="relative h-40 rounded-xl bg-cover bg-center"
        >
          {/* darkens only the background */}
          <div className="absolute inset-0 rounded-xl bg-black/30" />

          {/* title stays normal */}
          <div className="relative z-10 text-white">
            {cuisine.title}
          </div>
        </div>
      ))}
    </div>
  );
}

function Choices() {
    const [cuisines, setCuisines] = useState([]);

    useEffect(() => {
        fetch('/cuisines.json')
            .then((res) => res.json())
            .then((data) => {
                setCuisines(data);
            });
    }, []);

    return (
        <div className=" grid grid-cols-2 gap-2 p-2 h-full w-2/3">
            {cuisines.map((cuisine) => (
                <button key={cuisine.id} style={{ backgroundImage: `url(${cuisine.image})` }} className="brightness-70 rounded-xl bg-cover bg-center flex items-center justify-center ">
                    <h1 className=" font-bold text-8xl text-white text-neutral-200 text-neutral-400 font-semibold p-10 ">{cuisine.title}</h1>
                </button> 
            ))}
        </div>
    );
}
export function Cart() {

    return (
        <div className="bg-amber-500 w-1/3">
            <p>factura</p>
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
