import { Button } from "@/app/components/ui/button";
import { DialogFooter, DialogClose } from "@/app/components/ui/dialog";
import type { Order } from "../../kitchen";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { api } from "@/app/lib/http";

interface OrderElmProps {
	order: Order
}

export function NewAction({ order }: OrderElmProps) {
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: () =>
			api.patch("/kitchen/orders/accept/order", {
				orderId: order.id,
			}),

		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["NewOrders"],
			});
			queryClient.invalidateQueries({
				queryKey: ["Accepted Orders"],
			});
		},
	});

	return (
		<DialogFooter>
			<div className="flex w-full items-center gap-1.5 p-1">
				<Button disabled={mutation.isPending} onClick={() => mutation.mutate()}
					className="flex-1 h-10 bg-green-500 hover:bg-green-500 hover:opacity-80 cursor-pointer">
					Confirm
				</Button>


				<DialogClose render={<Button className="flex-1 h-10 text-black bg-gray-200 hover:bg-gray-200 hover:opacity-80 cursor-pointer">Close</Button>} />

			</div>
		</DialogFooter>
	);
}