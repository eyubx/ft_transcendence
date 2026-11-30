
import { Trash2, XIcon } from "lucide-react";
import { DialogClose, DialogTitle } from "@/app/components/ui/dialog";
import { useOrder } from "../store/useOrder";
import { MAX_ORDER_NOTE_LENGTH } from "../store/useCountNote";
import { Button } from "@base-ui/react";
import type { orderitem } from "../types/types";

function CartPrice({ amount }: { amount: number }) {
  const price = `${amount.toFixed(2)} MAD`;
  return <p className="min-w-0 max-w-full truncate text-right text-xs font-semibold" title={price}>{price}</p>;
}

function Cart({ setOpen }: { setOpen: React.Dispatch<React.SetStateAction<boolean>> }) {
  const { items, handleCartAdd, remouveItem, handleCartMin, submit } = useOrder();
  const handlerAdd = (c: orderitem) => handleCartAdd(c);
  const handlerMin = (c: orderitem) => handleCartMin(c);
  const handlerDelete = (c: orderitem) => remouveItem(c);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const vat = subtotal * 0.10;
  const total = subtotal + vat;
  const hasLongNote = items.some((item) => item.note.length > MAX_ORDER_NOTE_LENGTH);

  return (
    <div className="flex h-[min(620px,80dvh)] overflow-hidden flex-col gap-3 text-[#241b16]">
      <div className="flex shrink-0 items-center justify-between gap-2 rounded-md bg-[#f05b0b] px-4 py-2 text-white">
        <DialogTitle className="text-xl font-semibold">My cart</DialogTitle>
        <DialogClose className="flex size-9 shrink-0 items-center justify-center rounded-md hover:bg-white/20">
          <XIcon className="size-4"  />
        </DialogClose>
      </div>
      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-1">
        {
          items.length === 0 ? (
            <div className="flex min-h-32 items-center justify-center rounded-md border border-dashed border-[#ddcfc4] bg-[#fcfaf8] px-4 text-center text-sm text-[#806e62]">
              Your cart is empty. Add something delicious.
            </div>
          ) : items.map((c) => (
            <div key={c.cartId} className="grid grid-cols-[auto_minmax(0,1fr)_fit-content(25%)] gap-3 rounded-md border border-[#eadfd4] bg-white p-3">

              <img src={c.image} className="size-16 rounded-md object-cover sm:size-20" alt={c.name || "Food item"} />
              <div className="flex min-w-0 flex-col justify-between gap-2">
                <p className="truncate text-base font-medium sm:text-lg">{c.name || "Food item"}</p>
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => handlerMin(c)} className="flex min-h-9 min-w-9 items-center justify-center rounded-full bg-[#f3e9e0] text-lg active:scale-95">-</button>
                  <span className="flex min-h-11 min-w-8 items-center justify-center text-sm font-semibold">{c.quantity}</span>
                  <button type="button" onClick={() => handlerAdd(c)} className="flex min-h-9 min-w-9 items-center justify-center rounded-full bg-[#f3e9e0] text-lg active:scale-95">+</button>
                </div>
              </div>

              <div className="flex min-w-0 flex-col items-end justify-between gap-2">
                <button type="button" onClick={() => handlerDelete(c)} className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-[#806e62] active:scale-95 active:bg-[#f3e9e0]">
                  <Trash2 className="size-4" />
                </button>
                <CartPrice amount={c.price * c.quantity} />
              </div>
              {c.note.length > MAX_ORDER_NOTE_LENGTH && (
                <p className="col-span-full text-sm text-red-700">
                  This note is too long. Remove and re-add the item with a note of {MAX_ORDER_NOTE_LENGTH} characters or fewer.
                </p>
              )}
            </div>
          ))
        }
      </div>
      <div className="flex flex-col gap-2 rounded-md border border-[#eadfd4] bg-white p-2">
        <div className="flex items-baseline justify-between gap-2 rounded-md border border-[#eadfd4] p-2">
          <h1 className="shrink-0">Subtotal</h1>
          <CartPrice amount={subtotal} />
        </div>
        <div className="flex items-baseline justify-between gap-2 rounded-md border border-[#eadfd4] p-2">
          <h1 className="shrink-0">VAT (10%)</h1>
          <CartPrice amount={vat} />
        </div>
        <div className="flex items-baseline justify-between gap-2 rounded-md border border-[#eadfd4] p-2">
          <h1 className="shrink-0">Total</h1>
          <CartPrice amount={total} />
        </div>
        <Button disabled={hasLongNote} onClick={() => submit(setOpen)} className="min-h-11 rounded-md bg-[#e85d2a] p-3 text-center font-semibold text-white disabled:opacity-50 active:scale-[0.99] sm:hover:bg-[#c94e20]">Submit my order</Button>
      </div>
    </div>
  );
}

export default Cart;
