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


export function Opt({ fid, setselectedChoices }: { fid: number, setselectedChoices: (prev) => void }) {

  const [supplements, setSupplements] = useState<{id : number, title : string, price: string, type: string}[]>([]);
  useEffect(() => {
    async function fetchSupplemebts() {
      try {
        console.log(fid);
        const res = await fetch(`http://localhost:8080/api/menu/products/${fid}/supplementproduct`);

        if (!res.ok) {
          throw new Error("Failed to fetch Supplemebts");
        }

        const json = await res.json();
        setSupplements(json);

      } catch (error) {
        console.error(error);
      }
    }

    fetchSupplemebts();
  }, []);

console.log(supplements);

  return (
    <div className="flex flex-col gap-2">
      {supplements.map((option) => (
        <label
          key={option.id}
          className="flex cursor-pointer items-center justify-between rounded-lg border p-2 hover:bg-gray-100"
        >
          <h1>{option.type}</h1>

          <div className="flex items-center gap-3">
            <input
              onClick={() => setselectedChoices((prev) => [...prev, option])}
              type="checkbox"
              className="h-4 w-4"
              name={option.title}
              value={option.id}
            />

            <span>{option.title}</span>
          </div>

          <span className="font-medium">
            {option.price} MAD
          </span>
        </label>
      ))}
    </div>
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
  const [product, setProduct] = useState<{ id: number, image: string, price: number, description: string, name: string }[]>([]);
  const [note, setNote] = useState('');
  const [selectedChoices, setselectedChoices] = useState([]);

  useEffect(() => {
    async function fetchProduts() {
      try {
        const res = await fetch("http://localhost:8080/api/menu/products");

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
              alt={c.name}
              className="w-full h-40 object-cover  rounded-xl"
            />
            <div className="flex justify-between w-full mt-a">
              <h1 className="text-xl font-extrabold">{c.name}</h1>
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
                    <h2 className="font-bold text-2xl">{c.name}</h2>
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

export function MiniChat() {
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState("");

  const [data, setData] = useState([]);
  useEffect(() => { fetch("/chat.json").then((res) => res.json()).then((json) => setData(json)); }, []);
  const addmessage = () => {
    console.log(val);
    if (val === "")
      return;
    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: val,
    };

    setData((prev) => [...prev, userMessage]);
    setVal("");
  };
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [data]);


  return (
    <>
      {open &&
        <div className="fixed bg-orange-100 bottom-0  rounded-2xl flex  flex-col right-0 m-6  w-110 h-1/2 bg-cover bg-center">
          <div className="rounded-t-2xl font-mono text-xl text-white  bg-orange-600 flex justify-between p-3">
            <h1>chat</h1>
            <button onClick={() => setOpen(false)} >x</button>
          </div>
          <div className="flex  gap-3 flex-col flex-1  p-3 overflow-y-scroll">
            {
              data.map((chat) => (
                <div className={chat.role === "user" ? "rounded-lg w-3/4 bg-amber-600 text-white self-end" : "rounded-lg w-4/5  bg-gray-500 text-white "}>
                  <div className="p-2 rounded-sm">
                    <p className=" ">{chat.content}</p>
                    <p className="text-end pt-1 text-sm ">{chat.time}</p>
                    <div ref={bottomRef}></div>
                  </div>
                </div>
              ))
            }

          </div>
          <div className="flex   rounded-b-2xl justify-between gap-3  items-center m-2 bottom-0  ">
            <input type="text" value={val} onChange={(event) => (setVal(event.target.value))} onKeyDown={(e) => e.key === 'Enter' ? addmessage() : null} className="p-2 w-full  outline-2 outline-orange-600 rounded-2xl  " placeholder="chat with ai" />
            <MdSend className="w-10   p-1 text-white h-10 bg-orange-600 rounded-full " onClick={addmessage} />
          </div>
        </div>
      }
      {!open &&
        <div onClick={() => setOpen(true)} className="fixed  flex flex-col items-center justify-center bottom-0 w-20 h-20 rounded-full p-4  bg-orange-600 right-0 m-6">
          <img src="/robo.png" className="w-10  h-10" alt="robo" />
          <h1 className="font-normal text-sm ">Ask Ai</h1>
        </div>
      }
    </>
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

