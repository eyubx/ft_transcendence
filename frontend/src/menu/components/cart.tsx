import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";

function Cart() {
  const [count, setCount] = useState(1);
  return (
    <div className="flex   flex-col gap-2">
      <h1 className="text-center text-2xl rounded-xl bg-orange-500 mt-6 p-2 font-semibold">My cart</h1>
      <div>
        <div className="flex bg-white p-2 gap-3 rounded-2xl ">
          <img src="/images/cuisines/morocco.jpeg" className="w-20 object-cover rounded-xl" alt="cousous" />
          <div className="flex flex-col justify-between">
            <p className="text-xl font-medium">name</p>
            <div className="flex">
              <button onClick={() => setCount(count - 1)} disabled={count <= 1} className="bg-gray-300 w-8 h-8 flex items-center justify-center rounded-full"  >-</button>
              <button className="w-8 h-8">{count}</button>
              <button onClick={() => setCount(count + 1)} disabled={count >= 10} className="bg-gray-300 w-8 h-8 flex items-center justify-center rounded-full" >+</button>
            </div>
          </div>
          <div className="flex flex-col justify-between ml-auto">
           <DeleteIcon/>
            <p>price</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col border p-2 rounded-xl">
        <div className="flex justify-between">
          <h1>total</h1>
          <p>price</p>
        </div>
        <button>submit my order</button>
      </div>
    </div>
  );
}

export default Cart;

