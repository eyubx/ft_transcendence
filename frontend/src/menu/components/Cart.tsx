import {Trash } from "lucide-react";
import { useOrderItem } from "./store/countstore";
function Cart() {
  const { items, hanleCartAdd,remouveItem,total, hanleCartMin, submit } = useOrderItem();

  const handlerAdd = (c) =>  hanleCartAdd(c) ;
  const handlerMin = (c) => hanleCartMin(c);
  const handlerDelete = (c) => remouveItem(c);

  return (
    <div className="flex h-100 text-black flex-col gap-2">
      <h1 className="text-center text-2xl rounded-xl text-white bg-orange-600 mt-6 p-2 font-semibold">My cart</h1>
      <div className="overflow-y-auto flex-1">
        {
          items.map((c) => (
            <div key={c.cartId} className="flex bg-white p-2 gap-3 rounded-2xl ">

              <img src={c.image} className="w-20 object-cover rounded-xl" alt="cousous" />
              <div className="flex flex-col justify-between">
                <p className="text-xl font-medium">{c.name}</p>
                <div className="flex">
                  <button onClick={() => handlerMin(c)} className="bg-gray-300 w-8 h-8 flex items-center justify-center rounded-full"  >-</button>
                  <button className="w-8 h-8">{c.quantity}</button>
                  <button onClick={() => handlerAdd(c)} className="bg-gray-300 w-8 h-8 flex items-center justify-center rounded-full" >+</button>
                </div>
              </div>


              <div className="flex flex-col justify-between ml-auto">
                <Trash className="ml-auto" onClick={() => handlerDelete(c)} />
                <p>{c.total}MAD</p>
              </div>
            </div>
          ))
        }
      </div>
      <div className="flex flex-col gap-3 border-gray-400 border p-2 rounded-xl">
        <div className="flex border rounded-lg border-gray-600 p-2 justify-between">
          <h1>Total</h1>
          <p>{total}MAD</p>
        </div>
        <button onClick={submit} className="bg-orange-600 p-3 rounded-xl">submit my order</button>
      </div>
    </div>
  );
}

export default Cart;

