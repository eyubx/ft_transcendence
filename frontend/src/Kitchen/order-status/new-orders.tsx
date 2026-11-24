import { useQuery } from "@tanstack/react-query";
// import { getNewOrders } from "../api/orders-api";
import { TabsContent } from "@/app/components/ui/tabs"
import { OrderCard } from "../order-card-details/OrderCard";
import { ReceiptText } from "lucide-react";
import { LoaderCircle, CircleAlert } from "lucide-react"
import { api } from "@/app/lib/http";
import type { Order } from "../kitchen";
import { toast } from "@/app/components/ui/toast";
import { useRef, useEffect } from "react";

export function NewOrders() {

	const { data: orders, isPending, isError, error } = useQuery({
		queryFn: async () => {
			const res = await api.get<Order[]>("/kitchen/orders/new");
			return res.data
		},
		queryKey: ["New Orders"],
	})

	// notification for new orders
	const seenOrderIds = useRef<Set<number> | null>(null);

	useEffect(() => {
		if (!orders) return;

		// count all orders id to save them later
		const currentOrderIds = new Set(orders.map((order) => order.id));

		// for first intrence to kitchen load orders without notification
		if (seenOrderIds.current === null) {
			seenOrderIds.current = currentOrderIds;
			return;
		}

		// find new orders to notifiy about
		const newOrders = orders.filter(
			(order) => !seenOrderIds.current!.has(order.id)
		);

		for (const order of newOrders) {
			toast.add({
				title: "New order received",
				description: `Order #${order.id} is waiting.`,
				type: "info",
			});
		}

		// to keep the orders id of the present ones
		seenOrderIds.current = currentOrderIds;
	}, [orders]);

	if (isPending) {
		return (
			<TabsContent value="New Orders" className={"mt-30 sm:mt-35 md:mt-40 lg:mt-40 xl:mt-40 flex flex-col justify-center items-center"}>
				<LoaderCircle className="animate-spin text-[#a1a1a1] size-10 sm:size-10 md:size-15 lg:size-20 xl:size-25" />
				<h1 className="text-[#a1a1a1] font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">Loading Orders...</h1>
				<p className=" text-[#a1a1a1] text-md sm:text-lg md:text-xl lg:text-2xl xl:text-3xl">Please wait while we fetch your orders</p>
			</TabsContent>
		)
	}

	if (isError) {
		return (
			<TabsContent value="New Orders" className={"mt-30 sm:mt-35 md:mt-40 lg:mt-40 xl:mt-40 flex flex-col justify-center items-center"}>
				<CircleAlert className="text-red-600 size-10 sm:size-10 md:size-15 lg:size-20 xl:size-25" />
				<h1 className="text-red-600 font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">Failed to Load Orders!</h1>
				<p className=" text-red-600 text-md sm:text-lg md:text-xl lg:text-2xl xl:text-3xl">{error.message}</p>
			</TabsContent>
		)
	}

	return (
		<>
			{
				!orders.length ?
					(
						<TabsContent value="New Orders" className={"mt-30 sm:mt-35 md:mt-40 lg:mt-40 xl:mt-40 flex flex-col justify-center items-center"}>
							<ReceiptText className="text-[#a1a1a1] size-10 sm:size-10 md:size-15 lg:size-20 xl:size-25" />
							<h1 className="text-[#a1a1a1] font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">All caught up</h1>
							<p className=" text-[#a1a1a1] text-md sm:text-lg md:text-xl lg:text-2xl xl:text-3xl">New orders will appear here automatically</p>
						</TabsContent>
					) :
					(
						<TabsContent value="New Orders" className={"grid lg:grid-cols-3 md:grid-cols-2 gap-2"}>
							{orders.map((order) => (<OrderCard key={order.id} order={order} />))}
						</TabsContent>
					)
			}
		</>
	);
}