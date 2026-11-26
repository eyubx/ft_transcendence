import { Button } from "@/app/components/ui/button";
import { DialogFooter, DialogClose } from "@/app/components/ui/dialog";
import type { Order } from "../../kitchen";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { api } from "@/app/lib/http";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from "@/app/components/ui/dropdown-menu"
import React from "react";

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

	const burnedMutation = useMutation({
		mutationFn : (id :number) => api.patch("/kitchen/orders/burned/item", {itemId: id,}),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["Accepted Orders"],
			});
		},
	})
	return (
		<DialogFooter>
			<div className="flex flex-col w-full gap-1.5 p-1">
				<Button disabled={finishMutation.isPending} onClick={() => finishMutation.mutate()}
					className="h-10 bg-green-500 hover:bg-green-500 hover:opacity-80 cursor-pointer">
					Finish
				</Button>

				<div className="flex w-full items-center gap-1.5">
					<Button disabled={failedMutation.isPending} onClick={() => failedMutation.mutate()}
						className="flex-1 h-10 bg-red-600 hover:bg-red-600 hover:opacity-80 cursor-pointer">
						Cancel Order
					</Button>

					<DropdownMenu>
						<DropdownMenuTrigger render={<Button className="flex-1 h-10 bg-red-600 hover:bg-red-600 hover:opacity-80 cursor-pointer">
							Mark item as burned
						</Button>} />
						<DropdownMenuContent side="right">
							<DropdownMenuGroup>
								{order.items.map((item, index) => <React.Fragment key={item.id}>
									<DropdownMenuItem variant="destructive" disabled={burnedMutation.isPending} onClick={() => burnedMutation.mutate(item.id)}>{item.name}</DropdownMenuItem>
									{index !== order.items.length - 1 && (
										<DropdownMenuSeparator />
									)}
								</React.Fragment>
								)}

							</DropdownMenuGroup>

						</DropdownMenuContent>
					</DropdownMenu>
				</div>


				{/* <DialogClose render={<Button className="h-10 text-black bg-gray-200 hover:bg-gray-200 hover:opacity-80 cursor-pointer">Close</Button>} /> */}

			</div>
		</DialogFooter>
	);
}