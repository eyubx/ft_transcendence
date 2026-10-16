import "@/index.css";
import Navbar from "@/menu/components/navbar";
import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogTrigger
} from "@/app/components/ui/dialog";
import { HiOutlineArrowNarrowLeft } from "react-icons/hi";
import { MdAdd, MdSend } from "react-icons/md";
import Cart from "./cart";
import { useCount, useOrderItem } from "./store/countstore";
import { isEqual, omit } from "lodash";
import { Button } from "@/app/components/ui/button";
import MiniChat from "./MiniChat";
import Opt from "./Opt";
function Categories({ setSid }) {
  const [data, setData] = useState<{ image: string, title: string, id: number}[]>([]);
  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch("http://localhost:8080/api/menu/categories");

        if (!res.ok) {
          throw new Error("Failed to fetch categories");
        }

        const json = await res.json();
        setData(json);

      } catch (error) {
        console.error(error);
      }
    }

    fetchCategories();
  }, []);

  return (
    <>

      <div className="p-6 grid w-full gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3">
        {data.map((c) => (
          <div key={c.id}
            onClick={() => setSid(c.id)}
            className={`overflow-hidden rounded-2xl flex items-end  justify-center h-52 bg-cover bg-center w-full border bg-white  duration-300 hover:scale-102`}
          >


            <h1 className="text-4xl  p-1 font-semibold text-black">
              {c.title}
            </h1>
          </div>
        ))
        }
      </div >

    </>
  );
}




type Choicespros = {
  sid: (value: number) => void;
  setSid: (value: number) => void;
  setOpen: (value: number) => void;
  setFid: (value: number) => void;
  setOrder: (value: string) => void;
}


function Choices({ sid, setSid, setOpen, setFid, setOrder }: Choicespros) {
  const { counter, increment, reset, decrement } = useCount();
  const { items, addItem, updateItem } = useOrderItem();
  const [product, setProduct] = useState<{ id: number, image: string, price: number, description: string, title: string }[]>([]);
  const [note, setNote] = useState('');
  const [selectedChoices, setselectedChoices] = useState([]);

  useEffect(() => {
    async function fetchProduts() {
      try {
        const res = await fetch(`http://localhost:8080/api/menu/${sid}/products`);

        if (!res.ok) {
          throw new Error("Failed to fetch Produts");
        }

        const json = await res.json();
        setProduct(json);

      } catch (error) {
        console.error(error);
      }
    }

    fetchProduts();
  }, []);

  // const selectedFoods = foods.filter((f) => f.cuisineId === sid);
  const handleAdd = (plat) => {
    const optprice = selectedChoices.reduce((a, b) => a + b.price, 0)
    const newordr = {
      cartId: crypto.randomUUID(),
      foodId: plat.id,
      image: plat.image,
      name: plat.name,
      quantity: counter,
      price: plat.price,
      mealPrice: plat.price + optprice,
      note: note,

      total: (plat.price + optprice) * counter,
      options: selectedChoices,
      // i have to add a mini total for each object in case of increasse or decresse 
    }

    const isexist = items.find(ords => isEqual(omit(ords, ["quantity", "total", "cartId"]), omit(newordr, ["total", "quantity", "cartId"])));
    isexist != null ? updateItem(isexist, newordr.quantity) : addItem(newordr);
    reset();
  }

  return (
    <div className=" grid m-6">
      <HiOutlineArrowNarrowLeft onClick={() => setSid(0)} className="size-9   ml-3 bg-orange-600 text-white  hover:bg-orange-700 rounded-full" />
      <div className="p-2 grid col-span-full gap-5 xl:grid-cols-7 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 rounded-2xl">
        {product.map((c) => (
          <div
            key={c.id}
            className="bg-white gap-3 p-4 flex flex-col w-full h-full rounded-sm border border-gray-400"
          >
            <img
              src={c.image}
              alt={c.title}
              className="w-full h-40 object-cover  rounded-xl"
            />
            <div className="flex  justify-between w-full mt-a">
              <h1 className="text-xl font-extrabold">{c.title}</h1>
              <h1>{c.price} MAD</h1>
            </div>
            <p className="text-lg line-clamp-3 m-auto">{c.description}</p>
            <Dialog>

              <DialogTrigger render={
                <Button onClick={() => setFid(c.id)} className="w-full bg-orange-600 hover:bg-orange-700 text-white  font-bold p-5 rounded-sm mt-2 transition-colors"><MdAdd /> Add Item</Button>
              } />
              <DialogContent >
                <div className="flex flex-col items-center gap-2">
                  <img src={c.image} alt="choice image" className="rounded-full object-cover w-40 h-40" />
                  <div className="flex gap-10">
                    <h2 className="font-bold text-2xl">{c.title}</h2>
                    <h3 className="m-auto">{c.price}MAD</h3>
                  </div>
                  <div className="flex font-bold text-xl justify-between items-center  gap-2 ">
                    <button onClick={decrement} className="bg-gray-300 w-8 h-8 flex items-center justify-center rounded-full"  >-</button>
                    <button className="w-8 h-8">{counter}</button>
                    <button onClick={increment} className="bg-gray-300 w-8 h-8 flex items-center justify-center rounded-full" >+</button>
                  </div>
                </div>
                <Opt fid={c.id} setselectedChoices={setselectedChoices} />
                <input type="reset" onChange={(e) => setNote(e.target.value)} className="border border-gray-400 p-3 rounded-lg" placeholder="note...." />
                <button onClick={() => handleAdd(c)} className="bg-orange-600 hover:bg-orange-700 text-3xl p-2 rounded-sm  text-white font-semibold" >add</button>
              </DialogContent>
            </Dialog>
          </div>
        ))}
      </div>
    </div>
  );
}


export function Menu() {
  const [sid, setSid] = useState(0);
  const [open, setOpen] = useState(0);
  const [fid, setFid] = useState(1);
  const [order, setOrder] = useState([]);
  return (
    <div className="absolute text-black flex w-screen h-screen flex-col  bg-orange-50">
      <Dialog>
        <Navbar />
        {!sid ?
          <Categories setSid={setSid} />
          :
          <Choices sid={sid} setSid={setSid} setOpen={setOpen} setFid={setFid} setOrder={setOrder} />
        }
        <DialogContent className={`bg-orange-50`}>
          <Cart />
        </DialogContent>
      </Dialog>
      <MiniChat />
    </div>

  );
}

