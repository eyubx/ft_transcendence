import { Button } from "@/app/components/ui/button";
import { DialogFooter, DialogClose } from "@/app/components/ui/dialog";
import type { Order } from "../../kitchen";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { api } from "@/app/lib/http";

interface OrderElmProps {
	order: Order
}

export function AcceptedAction({ order }: OrderElmProps) {
	const queryClient = useQueryClient();

	const finishMutation = useMutation({
		mutationFn: () =>
			api.patch("/kitchen/orders/finish/order", {
				orderId: order.id,
			}),

		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["Accepted Orders"],
			});
			queryClient.invalidateQueries({
				queryKey: ["Finished Orders"],
			});
		},
	});

	const failedMutation = useMutation({
		mutationFn: () =>
			api.patch("/kitchen/orders/failed/order", {
				orderId: order.id,
			}),

		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["Accepted Orders"],
			});
		},
	});
	return (
		<DialogFooter>
			<div className="flex flex-col w-full gap-1.5 p-2">
				<div className="flex w-full items-center gap-1.5">
					<Button disabled={finishMutation.isPending} onClick={() => finishMutation.mutate()}
						className="flex-1 h-10 bg-green-500 hover:bg-green-500 hover:opacity-80 cursor-pointer">
						Finish
					</Button>

					<Button disabled={failedMutation.isPending} onClick={() => failedMutation.mutate()}
						className="flex-1 h-10 bg-red-600 hover:bg-red-600 hover:opacity-80 cursor-pointer">
						Failed
					</Button>
				</div>


				<DialogClose render={<Button className="h-10 text-black bg-gray-200 hover:bg-gray-200 hover:opacity-80 cursor-pointer">Close</Button>} />

			</div>
		</DialogFooter>
	);
}