import { OrderTabs } from "./order-tabs"
import useSseKitchen from "./sse/useSseKitchen";
import { Header } from "./header/header";
import { Separator } from "@/app/components/ui/separator";
import { Toaster } from "@/app/components/ui/toast";

interface Item {
	id: number,
	name: string,
	quantity: number,
	note: string | null,
	supplements: string[]
}

export interface Order {
	id: number;
	orderType: "DINE_IN" | "TAKEAWAY";
	items: Item[];
	status: "IDLE" | "PREPARING" | "FAILED" | "PREPARED"
}


export function Kitchen() {
	useSseKitchen();

	return (
		<>
			<Toaster />

			<Header />

			<Separator />

			<main className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-32 pt-3 min-h-screen bg-gray-100">

				<div className="mb-2">
					<h1 className="text-5xl font-bold">
						Kitchen Orders
					</h1>
					<p className="text-sm text-muted-foreground">Review incoming tickets and keep service moving.</p>
				</div>

				<OrderTabs />
			</main>
		</>
	);
}
