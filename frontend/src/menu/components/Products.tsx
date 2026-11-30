import { MdAdd } from "react-icons/md";
import { MAX_ORDER_NOTE_LENGTH, useCountNote } from "../store/useCountNote";
import { useOrder } from "../store/useOrder";
import {
  useQuery
} from '@tanstack/react-query'
import { Button } from "@/app/components/ui/button";
import Opt from "./Opt";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose
} from "@/app/components/ui/dialog";
import { api } from "@/app/lib/http";
import type { Choicespros, Product } from "../types/types";
import { useSupplement } from "../store/useSupplement";

function Products({ sid }: Choicespros) {

  const { counter, note, setNote, increment, reset, decrement } = useCountNote();
  const { createOrderItem } = useOrder();

  const { data, error, isLoading } = useQuery<Product[]>({
    queryKey: ["product", sid],
    queryFn: async () => {
      const res = await api.get(`/menu/${sid}/products`)
      return res.data;
    },
  });
  if (error) console.log("error");
  if (isLoading) console.log("loading");

  const resetAll = () => {
    useSupplement.setState({ supplements: [] });
    reset();
  }

  return (
    <div className="grid rounded-2xl grid-cols-[repeat(auto-fill,minmax(min(100%,200px),1fr))]  overflow-hidden gap-5">
      {data?.map((c) => (
        <div
          key={c.id}
          className="
        flex min-w-0 flex-col overflow-hidden
        rounded-2xl border border-[#eadfd4]
        bg-white shadow-[0_8px_24px_rgba(68,42,25,0.05)]
        transition-all duration-200
      "
        >
          <div className="overflow-hidden">
            <img
              src={c.image}
              alt={c.title}
              className="aspect-4/3  w-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>

          <div className="flex flex-1 flex-col gap-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <h2 className="min-w-0 text-lg font-bold leading-tight text-[#241b16]">
                {c.title}
              </h2>

              <span className="shrink-0 whitespace-nowrap text-sm font-bold text-[#e85d2a]">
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
                    onClick={resetAll}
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

              <DialogContent className="flex max-h-[90dvh] flex-col gap-0 p-0 sm:max-w-lg">
                <div className="flex shrink-0 items-center gap-4 p-4 pr-12">
                  <img
                    src={c.image}
                    alt={c.title}
                    className="size-20 shrink-0 rounded-xl object-cover sm:size-24"
                  />

                  <div className="min-w-0">
                    <h2 className="wrap-break-word text-xl font-bold">
                      {c.title}
                    </h2>
                    <p className="font-semibold text-[#e85d2a]">
                      {c.price} MAD
                    </p>
                  </div>
                </div>

                <div
                  className="
                    flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-4 pb-4
                    [&::-webkit-scrollbar]:w-2
                    [&::-webkit-scrollbar-track]:bg-gray-100
                    [&::-webkit-scrollbar-thumb]:rounded-full
                    [&::-webkit-scrollbar-thumb]:bg-gray-400
                    [&::-webkit-scrollbar-thumb:hover]:bg-gray-500
                  "
                >
                  <p className="wrap-break-word">{c.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Quantity</span>

                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={decrement}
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
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <Opt
                    fid={c.id}
                  />

                  <div className="flex flex-col gap-2">
                    <label htmlFor={`order-note-${c.id}`} className="text-sm font-semibold">
                      Special instructions
                    </label>

                    <textarea
                      id={`order-note-${c.id}`}
                      aria-describedby={`order-note-count-${c.id}`}
                      value={note}
                      maxLength={MAX_ORDER_NOTE_LENGTH}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Add a note..."
                      rows={3}
                      className="
                    w-full resize-none rounded-lg
                    border border-gray-300 p-3 text-sm
                    outline-none focus:border-orange-500
                  "
                    />
                    <p id={`order-note-count-${c.id}`} className="text-right text-xs text-gray-600">
                      {note.length} / {MAX_ORDER_NOTE_LENGTH} characters
                    </p>
                  </div>
                </div>

                <div className="shrink-0 border-t p-4">
                  <DialogClose render={
                    <Button
                      onClick={() => createOrderItem(c)}
                      className="
                    h-12 w-full rounded-lg
                    bg-[#e85d2a] text-base font-bold text-white
                    hover:bg-[#c94e20]
                    "
                    >
                      Add to Order
                    </Button>
                  } />
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      ))
      }
    </div >
  );
}

export default Products;
