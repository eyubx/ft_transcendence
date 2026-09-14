import DeleteIcon from "@mui/icons-material/Delete";

function Cart({setOpen}) {
  return (
    <div className="md:col-span-5 lg:col-span-4">
      <div className="sticky top-0  border flex flex-col gap-2  p-4 bg-amber-50">
        <div className="flex justify-between">
          <h1 className="text-2xl font-bold">Your Order</h1>
          <button onClick={() => setOpen(1)} className="size-8 bg-white rounded-full font-mono">x</button>
        </div>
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

export default Cart;