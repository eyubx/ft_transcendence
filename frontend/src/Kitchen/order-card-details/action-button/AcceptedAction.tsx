import { Button } from "@/app/components/ui/button";
import { DialogFooter } from "@/app/components/ui/dialog";
import type { Order } from "../../kitchen";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { api } from "@/app/lib/http";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/app/components/ui/dropdown-menu"
import React from "react";
import { isAxiosError } from "axios";
import { toast } from "@/app/components/ui/toast";
import { ScrollArea } from "@/app/components/ui/scroll-area";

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
			toast.add({
				title: "Order Completed Successfully",
				description: "The order has been marked as completed and is ready to be served.",
				type: "success"
			})
		},

		onError: (error) => {
			let description = "Could not mark the order as Finished. Please try again."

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
				title: "Could not finish order",
				description,
				type: "error",
			});
		}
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
			toast.add({
				title: "Order Cancelled",
				description: "You have successfully cancelled the order.",
				type: "success",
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

	const burnedMutation = useMutation({
		mutationFn: (id: number) => api.patch(
			"/kitchen/orders/burned/item", {
				itemId: id,
			}),
		
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["Accepted Orders"],
			});
			toast.add({
				title: "Item Marked as Burned",
				description: "The ingredients used for this item will be marked as waste.",
				type: "info",
			})
		},

		onError: (error) => {
			let description = "Could not mark the item as Burned. Please try again."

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
				title: "Could not mark burned item",
				description,
				type: "error",
			});
		}

	})
	return (
		<DialogFooter>
			<div className="flex flex-col w-full gap-1.5 p-1">
				<Button disabled={finishMutation.isPending || failedMutation.isPending || burnedMutation.isPending} onClick={() => finishMutation.mutate()}
					className="h-10 bg-green-500 hover:bg-green-500 hover:opacity-80 cursor-pointer">
					Finish
				</Button>

				<div className="flex w-full items-center gap-1.5">
					<Button disabled={failedMutation.isPending || finishMutation.isPending || burnedMutation.isPending} onClick={() => failedMutation.mutate()}
						className="flex-1 h-10 bg-red-600 hover:bg-red-600 hover:opacity-80 cursor-pointer">
						Cancel Order
					</Button>

					<DropdownMenu>
						<DropdownMenuTrigger render={<Button className="flex-1 h-10 bg-amber-600 hover:bg-amber-600 hover:opacity-80 cursor-pointer">
							Mark item as burned
						</Button>} />
						<DropdownMenuContent side="right" className={"mt-2 p-2"}>
							<ScrollArea className={"max-h-64"}>
							<DropdownMenuGroup>
								{order.items.map((item, index) => <React.Fragment key={item.id}>
									<DropdownMenuItem variant="destructive" disabled={burnedMutation.isPending || finishMutation.isPending || failedMutation.isPending} onClick={() => burnedMutation.mutate(item.id)}>{item.name}</DropdownMenuItem>
									{index !== order.items.length - 1 && (
										<DropdownMenuSeparator />
									)}
								</React.Fragment>
								)}

							</DropdownMenuGroup>
							</ScrollArea>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>


				{/* <DialogClose render={<Button className="h-10 text-black bg-gray-200 hover:bg-gray-200 hover:opacity-80 cursor-pointer">Close</Button>} /> */}

			</div>
		</DialogFooter>
	);
}