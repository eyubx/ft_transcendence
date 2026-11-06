import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

export default function Orders() {
  const queryClient = useQueryClient();

  const { data: orders = [] } = useQuery<number[]>({
    queryKey: ["orders"],
    queryFn: async () => [],
    staleTime: Infinity,
  });

  useEffect(() => {
    const source = new EventSource(
      "http://localhost:8080/api/menu/subscribe"
    );

    source.addEventListener("new-order", (event) => {
      const orderId: number = JSON.parse(event.data);

      console.log("New order received:", orderId);

      queryClient.setQueryData<number[]>(
        ["orders"],
        (old = []) =>
          old.includes(orderId)
            ? old
            : [orderId, ...old]
      );
    });

    return () => source.close();
  }, [queryClient]);

  return (
    <div>
      <h1>Orders</h1>

      {orders.map((orderId) => (
        <div key={orderId}>
          <h2>Order #{orderId}</h2>
        </div>
      ))}
    </div>
  );
}