import { Button } from "@/app/components/ui/button";
import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose} from "@/app/components/ui/dialog";
import {Utensils, PaperBag } from "lucide-react";
import type { Order } from "../kitchen";
import { ScrollArea } from "@/app/components/ui/scroll-area";
import { cn } from "cn";
import { NewAction } from "./action-button/NewAction";
import { AcceptedAction } from "./action-button/AcceptedAction";


interface OrderElmProps{
    order:Order
}

interface OrderListProps {
  items: Order["items"]
}

interface ItemSupplement{
    supplement:string[]
}

function SupplementList({ supplement }: ItemSupplement) {
    return (
        <div>
            {supplement.map((supp, index) => (
                <p key={index} className="text-sm text-muted-foreground">+ {supp}</p>
            ))}
        </div>
    );
}

function DetailList({ items }: OrderListProps) {
    return (
        <div>
            {items.map((item, index) => (
                <div key={index} className="flex items-center gap-1.5 p-1">
                    <div className="border rounded-sm w-8 h-8 flex items-center justify-center font-bold bg-muted">
                        {item.quantity}x
                    </div>

                    <div>
                        <p className="font-bold">{item.name}</p>
                        <SupplementList supplement={item.supplements}/>
                        {item.note && (
                            <p className="text-sm text-muted-foreground">
                                Note: {item.note}
                            </p>
                        )}

                    </div>
                </div>
            ))}
        </div>
    );
}

export default function Detail({ order }: OrderElmProps) {

    const cardColor:string = order.orderType === "TAKEAWAY" ? "bg-[#6EF0C2] text-[#075748]" : "bg-[#5EB1FB] text-[#123D68]";

    return (
        <Dialog>

			<DialogTrigger render={<Button className={"w-full h-10 bg-green-500 hover:bg-green-500 hover:opacity-80 cursor-pointer"}>
                {/* changing the card button text according to the order status */}
                {order.status == "IDLE" ? "Accept" : order.status == "PREPARING" ? "Mark Finished" : "See Details"}
                </Button>}/>

            <DialogContent showCloseButton={false}>

                <div className="flex items-center justify-between px-3 pt-3">
                    
					<DialogHeader>
                        <DialogTitle className="font-bold">
                            Order #{order.id}
                        </DialogTitle>

                        <DialogDescription>
                            Complete order details
                        </DialogDescription>
                    </DialogHeader>

                    <div className={cn("border rounded-sm p-1.5 flex items-center gap-1 font-bold", cardColor)}>
                        {order.orderType === "TAKEAWAY" ? <PaperBag size={16}/> : <Utensils size={16}/>}
                        {order.orderType}
                    </div>
                </div>

                <hr  />

				<ScrollArea className={"h-72"}>
                    <DialogDescription className={"font-bold"}>Orders Items</DialogDescription>
                    <DetailList items={order.items} />
                    {/* to add supplement */}
				</ScrollArea>


                {order.status == "IDLE" ? <NewAction order={order}/>
                    :
                    order.status == "PREPARING" ? <AcceptedAction order={order}/>
                        :
                        <DialogFooter>
                            <DialogClose render={<Button className="h-10 w-full text-black bg-gray-200 hover:bg-gray-200 hover:opacity-80 cursor-pointer">Close</Button>} />
                        </DialogFooter>
                }

            </DialogContent>
        </Dialog>
    );
}


// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/app/components/ui/accordion"

// const items = [
//   {
//     value: "notifications",
//     trigger: "Notification Settings",
//     content:
//       "Manage how you receive notifications. You can enable email alerts for updates or push notifications for mobile devices.",
//   },
//   {
//     value: "privacy",
//     trigger: "Privacy & Security",
//     content:
//       "Control your privacy settings and security preferences. Enable two-factor authentication, manage connected devices, review active sessions, and configure data sharing preferences. You can also download your data or delete your account.",
//   },
//   {
//     value: "billing",
//     trigger: "Billing & Subscription",
//     content:
//       "View your current plan, payment history, and upcoming invoices. Update your payment method, change your subscription tier, or cancel your subscription.",
//   },
// ]

// export function AccordionMultiple() {
//   return (
//     <Accordion multiple className="max-w-lg" defaultValue={["notifications"]}>
//       {items.map((item) => (
//         <AccordionItem key={item.value} value={item.value}>
//           <AccordionTrigger>{item.trigger}</AccordionTrigger>
//           <AccordionContent>{item.content}</AccordionContent>
//         </AccordionItem>
//       ))}
//     </Accordion>
//   )
// }
