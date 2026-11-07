export interface SupplementaryItem
{
    supplementId: number,
    title: string,
    price: number,
}

export interface OrderItem
{
    orderItemId: number,
    productId: number,
    title: string,
    price: number,
    orderNote: string | null,
    supplements: SupplementaryItem[],
    supplementationPrice: number,
}
