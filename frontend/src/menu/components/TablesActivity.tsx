import { useQuery } from '@tanstack/react-query'

type ResponseTable = {
    id: number,
    name: string,
    status:  boolean,
    nedeattention: boolean,



}


function TableActivity() {
  const { data, isLoading, error } = useQuery<ResponseTable[]>({
    queryKey: ["restaurant-tables"],

    queryFn: async () => {
      const res = await fetch("http://localhost:8080/api/menu/tables");

      if (!res.ok) {
        throw new Error("Failed to fetch tables");
      }

      return res.json();
    },
  });

  if (isLoading) return <p>Loading tables...</p>;

  if (error) return <p>"error message</p>;

  return (
    <div className="flex flex-wrap gap-3">
      {data?.map((c) => (
        <div
          key={c.id}
          className={`
            rounded-lg p-4 text-white
            ${c.status ? "bg-red-500" : "bg-green-600"}
          `}
        >
          <h1>{c.name}</h1>
        </div>
      ))}
    </div>
  );
}

export default TableActivity;