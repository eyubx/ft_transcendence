import {Card,CardAction,CardContent,CardDescription,CardFooter,CardHeader,CardTitle} from "@/app/components/ui/card"
import {Utensils, PaperBag } from "lucide-react";
// import { Button } from "../components/ui/button";
import type { Order } from "../kitchen";
import Detail from "./Detail";
import { cn } from "cn";


interface OrderElmProps{
	order:Order
}

interface OrderListProps {
  items: Order["items"];
}

function OrderList({ items }: OrderListProps) {

	//this vars is for if the order has more than 3 items
	//to display there is more items (need to click Detail to see them)
	const hasMoreItems = items.length > 3;
	const displayedItems = hasMoreItems ? items.slice(0, 3) : items;

	return (
	<>
		{displayedItems.map((item, index) => (
			<div key={index} className="flex items-center gap-1.5 p-1">
				<div className="border rounded-sm w-7 h-7 flex items-center justify-center font-bold shrink-0 bg-muted">
					{item.quantity}x
				</div>
	    		<p className="font-bold">{item.name}</p>
			</div>
		))}

		{hasMoreItems && <p className="p-1 text-sm text-muted-foreground italic">+{items.length - 3} more items (See Detail)</p>}
	</>
	);
}

export function OrderCard({order}:OrderElmProps){

	const cardColor:string = order.orderType === "TAKEAWAY" ? "bg-[#6EF0C2] text-[#075748]" : "bg-[#5EB1FB] text-[#123D68]";

	return(
		<div>
			<Card className="m-2 h-90 ">
				<CardHeader>
					<CardTitle className="font-bold">#{order.id}</CardTitle>
					<CardDescription>{order.status === "IDLE" ? "New Order"
										: order.status === "PREPARING" ? "Accepted Order" 
										: "Finished Order"}</CardDescription>
					<CardAction className={cn("border rounded-sm p-1.5 flex items-center gap-1 font-bold", cardColor)}>
						{order.orderType === "TAKEAWAY" ? <PaperBag size={16}/> : <Utensils size={16}/>}
						{order.orderType}
					</CardAction>
				</CardHeader>

				<hr className="mt-1"/>

				<CardContent>
					<CardDescription className="font-bold">Order Items</CardDescription>
					<OrderList items={order.items}/>
				</CardContent>

				<CardFooter className="mt-auto">
					<Detail order={order}/>
				</CardFooter>

			</Card>
		</div>
	);
}
