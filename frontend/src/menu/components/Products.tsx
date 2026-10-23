import { useState, useEffect } from "react";
import { MdAdd } from "react-icons/md";
import { useCount, useOrderItem } from "./store/countstore";
import { isEqual, omit } from "lodash";
import { Button } from "@/app/components/ui/button";
import Opt from "./Opt";
import {
  Dialog,
  DialogContent,
  DialogTrigger
} from "@/app/components/ui/dialog";
``
type Choicespros = {
  sid: number;
  setSid: (value: number) => void;
  setOpen: (value: number) => void;
  setFid: (value: number) => void;
  setOrder: (value: string) => void;
}
type SupplementProduct = {
  id: number;
  price: number;
  supplement: {
    id: number;
    title: string;
    type: string;
  };
};
type types = {
  cartId: string;
  foodId: number;
  quantity: number;
  image: string,
  price: string,
  note: string;
  total: number;
  options: SupplementProduct[];
}
function Products({ sid, setSid, setOpen, setFid, setOrder }: Choicespros) {
  
const { counter, increment, reset, decrement } = useCount();
  const [suppprice, setPrice] = useState(0)
  const { items, addItem, updateItem } = useOrderItem();
  const [product, setProduct] = useState<{ id: number, image: string, price: number, description: string, title: string }[]>([]);
  const [note, setNote] = useState('');
  const [selectedChoices, setselectedChoices] = useState<SupplementProduct[]>([]);
  console.log(selectedChoices);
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
  }, [sid]);
  console.log(selectedChoices);
  // const selectedFoods = foods.filter((f) => f.cuisineId === sid);
  const handleAdd = (c) => {
    const newordr: types = {
      cartId: crypto.randomUUID(),
      foodId: c.id,
      quantity: counter,
      note: note,
      image: c.image,
      price: c.price + suppprice,
      total: (suppprice + c.price) * counter,
      options: selectedChoices,
    }

    const isexist = items.find(ords => isEqual(omit(ords, ["quantity", "total", "cartId"]), omit(newordr, ["total", "quantity", "cartId"])));
    isexist != null ? updateItem(isexist, newordr.quantity) : addItem(newordr);
    reset();
  }
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-4 p-4">
      {product.map((c) => (
        <div
          key={c.id}
          onClick={() => console.log(c.image)}
          className="
        flex min-w-0 flex-col overflow-hidden
        rounded-xl border border-gray-200
        bg-white shadow-sm
        transition-all duration-200
      "
        >
          <div className="overflow-hidden">
            <img
              src={c.image}
              alt={c.title}
              className="aspect-4/3 w-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>

          <div className="flex flex-1 flex-col gap-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <h2 className="min-w-0 text-lg font-bold leading-tight text-gray-900">
                {c.title}
              </h2>

              <span className="shrink-0 whitespace-nowrap text-sm font-bold text-orange-600">
                {c.price} MAD
              </span>
            </div>

            <p className="line-clamp-2 text-sm leading-relaxed text-gray-500">
              {c.description}
            </p>

            <Dialog>
              <DialogTrigger
                render={
                  <Button
                    onClick={() => setFid(c.id)}
                    className="
                  mt-auto h-11 w-full rounded-lg
                  bg-orange-600 font-semibold text-white
                  hover:bg-orange-700
                "
                  >
                    <MdAdd className="size-5" />
                    Add Item
                  </Button>
                }
              />

              <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                <div className="flex flex-col gap-5">

                  <div className="flex items-center gap-4">
                    <img
                      src={c.image}
                      alt={c.title}
                      className="size-24 shrink-0 rounded-xl object-cover"
                    />

                    <div className="min-w-0">
                      <h2 className="text-xl font-bold">
                        {c.title}
                      </h2>
                      <p className="font-semibold text-orange-600">
                        {c.price} MAD
                      </p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Quantity</span>

                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={decrement}
                        aria-label="Decrease quantity"
                      >
                        -
                      </Button>

                      <span className="min-w-6 text-center font-semibold">
                        {counter}
                      </span>

                      <Button
                        variant="outline"
                        size="icon"
                        onClick={increment}
                        aria-label="Increase quantity"
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  {/* Supplements */}
                  <Opt
                    fid={c.id}
                    setselectedChoices={setselectedChoices}
                  />

                  {/* Notes */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold">
                      Special instructions
                    </label>

                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Add a note..."
                      rows={3}
                      className="
                    w-full resize-none rounded-lg
                    border border-gray-300 p-3 text-sm
                    outline-none focus:border-orange-500
                  "
                    />
                  </div>

                  {/* Add button */}
                  <Button
                    onClick={() => handleAdd(c)}
                    className="
                  h-12 w-full rounded-lg
                  bg-orange-600 text-base font-bold text-white
                  hover:bg-orange-700
                "
                  >
                    Add to Order
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Products;