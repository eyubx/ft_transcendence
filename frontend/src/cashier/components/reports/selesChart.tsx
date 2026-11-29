import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { DailySalesSummary } from "@/cashier/interface/dailySalesSummary";




export default function  SalesChart(salesData: DailySalesSummary )
{
    const chartData = [
        {name:"Dine-in" , amount: salesData.totalDineInSales},
        {name:"Takeaway" , amount: salesData.totalTakeawaySales},
    ]
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical">
                <XAxis type="number"/>
                <YAxis type="category" dataKey="name" width={90} />
                <Tooltip />
                <Bar dataKey="amount" name="Sales (MAD)" fill="#F54E1E" radius={[0,6,6,0]} />
            </BarChart>

        </ResponsiveContainer>

    )
}