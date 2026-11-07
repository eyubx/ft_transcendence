import type { OrderItem } from "@/cashier/interface/orderItem";
import type {  LiveOrders } from "@/cashier/interface/liveOrders";
import type { GroupedItem } from "../type/GroupedItem";

export function groupItemsByTitle(items: OrderItem[]) :GroupedItem[]
{
  const groupedItems = new Map<string, { quantity: number, title: string , totalPrice?: number, onePriceItem?: number }>();
  
  for (const item of items)
  {
    if (groupedItems.has(item.title))
    {
      groupedItems.get(item.title)!.quantity++;
      groupedItems.get(item.title)!.totalPrice! += item.price;
    }
    else
    {
      groupedItems.set( item.title, { quantity: 1, title: item.title, totalPrice: item.price, onePriceItem: item.price });
    }
  }
  return Array.from(groupedItems.values());
}

export function calculateTotalPrice(items: LiveOrders["liveOrders"]){

    let totalPrice  = 0;
    for (const order of items)
    {
        totalPrice += order.totalPrice;
    }
    return totalPrice;
}
