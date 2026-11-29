import { Button } from "@/app/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/app/components/ui/dialog";
import { Utensils, PaperBag } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/app/components/ui/accordion"
import type { Order } from "../kitchen";
import { ScrollArea } from "@/app/components/ui/scroll-area";
import { cn } from "cn";
import { NewAction } from "./action-button/NewAction";
import { AcceptedAction } from "./action-button/AcceptedAction";


interface OrderElmProps {
    order: Order
}

interface OrderListProps {
    items: Order["items"]
}

interface ItemSupplement {
    supplement: string[]
}

function SupplementList({ supplement }: ItemSupplement) {
    return (
        <div className="flex flex-col text-sm text-muted-foreground gap-1">
            <p>Supplement:</p>        
                {supplement.map((supp, index) => (
                    <div key={index} >+ {supp}</div>
                ))}
        </div>
    );
}

function DetailList({ items }: OrderListProps) {
    return (
        <div>
            <Accordion multiple >
                {items.map((item, index) => (
                    <AccordionItem key={index} value={item.name}>
                        <AccordionTrigger className="flex items-center gap-1 cursor-pointer">
                            <div className="border rounded-sm w-8 h-8 flex items-center justify-center font-bold bg-muted">
                                {item.quantity}x
                            </div>
                            <p className="font-bold">{item.name}</p>
                        </AccordionTrigger>
                        <AccordionContent>
                            {item.note && (
                                <div className="text-sm text-muted-foreground">
                                    <p>Note:</p>
                                    <p className="mr-2 break-all">{item.note}</p>
                                </div>
                            )}
                            <br/>
                            {item.supplements.length > 0 &&
                                <SupplementList supplement={item.supplements} />
                            }

                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    );
}

export default function Detail({ order }: OrderElmProps) {

    const cardColor: string = order.orderType === "TAKEAWAY" ? "bg-[#6EF0C2] text-[#075748]" : "bg-[#5EB1FB] text-[#123D68]";

    return (
        <Dialog>

            <DialogTrigger render={<Button className={"w-full h-10 hover:opacity-90 cursor-pointer"}>
                {/* changing the card button text according to the order status */}
                {order.status == "IDLE" ? "Accept" : order.status == "PREPARING" ? "Mark Finished" : "See Details"}
            </Button>} />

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
                        {order.orderType === "TAKEAWAY" ? <PaperBag size={16} /> : <Utensils size={16} />}
                        {order.orderType}
                    </div>
                </div>

                <hr />

                <ScrollArea className={"h-72"}>
                    <DialogDescription className={"font-bold"}>Orders Items</DialogDescription>
                    <DetailList items={order.items} />
                </ScrollArea>

                {order.status == "IDLE" ? <NewAction order={order} />
                    :
                    order.status == "PREPARING" ? <AcceptedAction order={order} />
                        :
                        <DialogFooter>
                            <DialogClose render={<Button className="h-10 w-full text-black bg-gray-200 hover:bg-gray-200 hover:opacity-80 cursor-pointer">Close</Button>} />
                        </DialogFooter>
                }

            </DialogContent>
        </Dialog>
    );
}
