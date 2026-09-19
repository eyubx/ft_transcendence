import "@/index.css";
import Navbar from "@/menu/components/navbar";
import { useState, useEffect, use } from "react";
import {
  Dialog,
  DialogContent,
  DialogTrigger
} from "@/app/components/ui/dialog";
import { HiOutlineArrowNarrowLeft } from "react-icons/hi";

import { MdSend } from "react-icons/md";
import Cart from "./cart";
function Categories({ setSid }) {
  const [data, setData] = useState<{ image: string, title: string, id: number }[]>([]);
  useEffect(() => {
    async function fetchCategories() {
      const res = await fetch("/cuisines.json");
      const json = await res.json();

      setData(json);
    }

    fetchCategories();
  }, []);

  return (
    <>

      <div className="p-6 grid w-full gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3">
        {data.map((c) => (
          <div
            onClick={() => setSid(c.id)}
            className={`overflow-hidden rounded-2xl flex items-end  justify-center h-52 bg-cover bg-center w-full border bg-white  duration-300 hover:scale-102`}
            style={{
              backgroundImage: `
          linear-gradient(to top, rgba(0,0,0,1), transparent),
          url("${c.image}")
          `,
            }}
          >


            <h1 className="text-4xl  p-1 font-semibold text-white">
              {c.title}
            </h1>
          </div>
        ))
        }
      </div >

    </>
  );
}

export function Opt({ fid }: { fid: number }) {
  const [opt, setOpt] = useState<{ foodId: number }[]>([]);
  useEffect(() => {
    fetch("/options.json")
      .then((res) => res.json())
      .then(json => setOpt(json))
  }, []);

  const target = opt.find((f) => f.foodId === fid);
  const sauces = target?.options.filter(o => o.type === "sauce");
  const extras = target?.options.filter(o => o.type === "extra");
  const fries = target?.options.filter(o => o.type === "fries");

  const sections = [
    { title: "Sauce", items: sauces },
    { title: "Extra", items: extras },
    { title: "Fries", items: fries },
  ];

  return (
    <div className="flex flex-col gap-6">
      {sections.map(
        ({ title, items }) =>
          items?.length > 0 && (
            <>
              <h2 className="text-xl font-bold">{title}</h2>
              <div key={title} className="flex gap-3">

                {items.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      value={item.id}
                      className="h-4 w-4"
                    />
                    <span>{item.name}</span>
                  </label>
                ))}
              </div>
            </>
          )
      )}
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
  const [count, setCount] = useState(1)
  const [foods, setFoods] = useState<{ id: number, image: string, price: number, description: string, name: string }[]>([]);

  useEffect(() => {
    fetch("/foods.json")
      .then((res) => res.json())
      .then((json) => setFoods(json));
  }, []);

  const selectedFoods = foods.filter((f) => f.cuisineId === sid);

  return (
    <div className=" grid m-6">
      <HiOutlineArrowNarrowLeft onClick={() => setSid(0)} className="size-9   ml-3 bg-orange-600 text-white  hover:bg-orange-700 rounded-full" />
      <div className="p-2 grid col-span-full gap-6 xl:grid-cols-7 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 rounded-2xl">
        {selectedFoods.map((c) => (
          <div
            key={c.id}
            className="bg-white gap-3 p-2 flex flex-col w-full h-full rounded-2xl border border-gray-400"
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

              <DialogTrigger>
                <button onClick={() => setFid(c.id)} className="w-full bg-orange-600 hover:bg-orange-700 text-white  font-bold p-3 rounded-full transition-colors">
                  Add to cart
                </button>
              </DialogTrigger>
              <DialogContent >
                <div className="flex flex-col items-center gap-2">
                  <img src={c.image} alt="choice image" className="rounded-full object-cover w-40 h-40" />
                  <h2 className="font-bold text-2xl">{c.name}</h2>
                  <div className="flex font-bold text-xl justify-between items-center  gap-2 ">
                    <button onClick={() => setCount(count - 1)} disabled={count <= 1} className="bg-gray-300 w-8 h-8 flex items-center justify-center rounded-full"  >-</button>
                    <button className="w-8 h-8">{count}</button>
                    <button onClick={() => setCount(count + 1)} disabled={count >= 10} className="bg-gray-300 w-8 h-8 flex items-center justify-center rounded-full" >+</button>
                  </div>
                </div>
                <Opt fid={c.id} />
                <input type="text" className="border border-gray-400 p-3 rounded-lg" placeholder="some instruction in the cocking part...." />
                <button className="bg-orange-600 hover:bg-orange-700 text-3xl p-2 rounded-xl  text-white font-semibold" >add</button>
              </DialogContent>
            </Dialog>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MiniChat() {

  return (
    <div className="w-80 h-120 fixed  bottom-10 right-6 duration-200 bg-white">
      <div className="flex flex-col bg-amber-200">
        <div className="w-full  h-108 bg-amber-50">
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
          <h1>conversation</h1>
        </div>
        <hr  />
        <div className="flex  justify-between h-12 w-full bg-gray-100">
 
          <input className="w-full bg-amber-200" type="message" placeholder="messge " />
          <MdSend  className="bg-gray-500 size-8 rounded-full p-1 text-center" />
        </div>
      </div>
    </div>
  );
}
export function Menu() {
  const [sid, setSid] = useState(0);
  const [open, setOpen] = useState(0);
  const [fid, setFid] = useState(1);
  const [order, setOrder] = useState([]);
  const [chat, setChat] = useState(0);
  return (
    <div className="text-black flex w-screen h-screen flex-col  bg-orange-50">
      <Dialog>
        <Navbar setOpen={setOpen} />
        {!sid ?
          <Categories setSid={setSid} />
          :
          <Choices sid={sid} setSid={setSid} setOpen={setOpen} setFid={setFid} setOrder={setOrder} />
        }
        <DialogContent className={`pt-9`}>
          <Cart />
        </DialogContent>
      </Dialog>
      <button onClick={() => setChat(!chat ? chat + 1 : chat - 1)} className="font-bold text-2xl fixed   right-0 bottom-0  m-2 bg-gray-300 ">chat with ai</button>
      {chat && <MiniChat />}
    </div>
  );
} 