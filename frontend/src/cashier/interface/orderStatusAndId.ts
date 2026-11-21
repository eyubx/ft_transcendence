export interface OrderStatusAndId {
    orderId: number;
    message: string;
    status: "IDLE" | "PREPARING" | "FAILED" | "PREPARED" | "SERVED" | "PAID" | "UNKNOWN";
    type: "DINE_IN" | "TAKEAWAY";
    tableName: string | null;
}
