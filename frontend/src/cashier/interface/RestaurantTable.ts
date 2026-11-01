

export interface RestaurantTablesInfo{
    id : number,
    name: string,
    status: boolean,
    needAttention: boolean,
    
}

export interface RestaurantTables
{
    tables: RestaurantTablesInfo[],
    availableCount: number,
    occupiedCount: number,
    needAttentionCount: number,
}
