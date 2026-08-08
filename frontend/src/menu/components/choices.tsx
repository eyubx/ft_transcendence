import { useState, useEffect } from "react";

interface p{
    img :string;
    name : string;
    price: string;
    discription: string;

}
export function TypeOfCuisine(obj : p){
    return (
    <div className=" bg-[url(`${obj.img}`)] bg-no-repeat bg-cover bg-center">
        <p className="">mal limag mabatch tkhdm walakin rnsawb mha db</p>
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
    <div className="flex p-2 h-full w-100">
      {/* {cuisines.map((cuisine) => (
        <div key={cuisine.id} style={{ backgroundImage: `url(${cuisine.image})` }} className=" bg-cover bg-center ">
           <h1 className="text-2xl p-20 ">{cuisine.title}</h1>
        </div>
      ))} */}
    </div>
  );
}
export function Cart(){
  
    return (
        <div className="bg-amber-500">
            <p>factura</p>
        </div>
    );
}
export default function Body(){
    return (
    <div className="flex justify-between gap-10 bg-amber-200 rounded-xl mx-6">
       <Choices/>
       <Cart/>
    </div>
    );
}
