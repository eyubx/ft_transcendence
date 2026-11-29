import { Button } from "@/app/components/ui/button";
import { DialogFooter, DialogClose } from "@/app/components/ui/dialog";
import type { Order } from "../../kitchen";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { api } from "@/app/lib/http";
import { toast } from "@/app/components/ui/toast";
import { isAxiosError } from "axios";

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
				queryKey: ["New Orders"],
			});
			queryClient.invalidateQueries({
				queryKey: ["Accepted Orders"],
			});

			toast.add({
				title: "Order Accepted Successfully",
				description: "You have successfully accepted the order. Go to the Accepted tab to view all your accepted orders.",
				type: "success"
			})
		},

		onError: (error) => {
			let description = "Could not Accept the order. Please try again.";

			if (isAxiosError(error)) {
				description =
					error.response?.data?.error ??
					error.response?.data?.message ??
					error.response?.data?.detail ??
					error.message;
			} else if (error instanceof Error) {
				description = error.message;
			}

			toast.add({
				title: "Could not accept order",
				description,
				type: "error",
			});
		},
	});

	const failedMutation = useMutation({
			mutationFn: () =>
				api.patch("/kitchen/orders/cancel/order", {
					orderId: order.id,
				}),
	
			onSuccess: () => {
				queryClient.invalidateQueries({
					queryKey: ["New Orders"],
				});

				toast.add({
				title: "Order Cancelled Successfully",
				description: "You have successfully cancelled the order.",
				type: "success"
			})
			},
	
			onError: (error) => {
				let description = "Could not Cancel the order. Please try again."
	
				if (isAxiosError(error)) {
					description =
						error.response?.data?.error ??
						error.response?.data?.message ??
						error.response?.data?.detail ??
						error.message;
				} else if (error instanceof Error) {
					description = error.message;
				}
				toast.add({
					title: "Could not cancel order",
					description,
					type: "error",
				});
			}
		});

	return (
		<DialogFooter>

			<div className="flex flex-col w-full gap-1.5 p-1">

			
			<div className="flex w-full items-center gap-1.5">
				<Button disabled={mutation.isPending || failedMutation.isPending} onClick={() => mutation.mutate()}
					className="flex-2 h-10 hover:opacity-90 cursor-pointer">
					Confirm
				</Button>

				<Button disabled={failedMutation.isPending || mutation.isPending} onClick={() => failedMutation.mutate()}
					className="flex-1 h-10 bg-red-600 hover:bg-red-600 hover:opacity-80 cursor-pointer">
					Cancel Order
				</Button>

			</div>

				<DialogClose render={<Button className=" h-10 text-black bg-gray-200 hover:bg-gray-200 hover:opacity-80 cursor-pointer">Close</Button>} />
</div>
		</DialogFooter>
	);
}