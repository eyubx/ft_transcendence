import { useQuery } from '@tanstack/react-query'
import { Bell, Utensils } from 'lucide-react';

type ResponseTable = {
  id: number,
  name: string,
  status: boolean,
  needAttention: boolean,



}

type Tabescount = {
  occupied: number,
  available: number,
  needAttention: number,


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
  const couts = data?.reduce<Tabescount>((count, tables) => {
    tables.status ? count.occupied++ : count.available++;
    tables.needAttention ? count.needAttention++ : count.needAttention;

    return count;
  },
    {
      occupied: 0,
      needAttention: 0,
      available: 0
    })
  if (isLoading) return <p>Loading tables...</p>;

  if (error) return <p>"error message</p>;

  return (
    <div className="m-6">
      <div className='flex justify-between '>
        <div>
          <h1>Resturant Tabes</h1>
          <p>Manage your dining area</p>
        </div>
        <Utensils />
      </div>
      <div className='flex'>
        <div>

          <h1>{couts?.available}</h1>
        </div>
        <div>
          <h1>{couts?.occupied}</h1>
        </div>
        <div>
          <h1>{couts?.needAttention}</h1>
        </div>
      </div>
      <div className='flex justify-between'>
        <h1>All tables</h1>
        <h3>tanes number</h3>
      </div>
      <Bell />
      <div className='flex'>
        {data?.map((c) => (

          <div
            key={c.id}
            className={`
              rounded-lg p-4 text-white
              ${c.status ? "bg-red-500" : "bg-green-600"}
              `}
          >
            <h1>{c.name}</h1>
            <h1>ara bara3</h1>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TableActivity;