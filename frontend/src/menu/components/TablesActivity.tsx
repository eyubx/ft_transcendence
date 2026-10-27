import StatCard from '@/app/components/ui/statcard';
import { useQuery } from '@tanstack/react-query'
import { Bell, CircleCheck, Table2, Users, Utensils } from 'lucide-react';
import { useOrderItem } from './store/countstore';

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
  const { Tableid } = useOrderItem();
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
  const counts = data?.reduce<Tabescount>((count, tables) => {
    tables.status ? count.occupied++ : count.available++;
    tables.needAttention ? count.needAttention++ : count.needAttention

    return count;
  },
    {
      occupied: 0,
      needAttention: 0,
      available: 0
    })
  if (isLoading) return <p>Loading tables...</p>;

  if (error) return <p>"error message</p>;
  const status = (c) =>  
      c.status ? c.needAttention ? "Needs Attention" : "Occupied" : "Available";
  return (
    <div className="p-10 bg-orange-50 min-h-screen min-w-screen text-black flex flex-col gap-10">
      <div className='flex justify-between '>
        <div>
          <h1 className='text-4xl'>Resturant Tabes</h1>
          <p className='text-lg'>Manage your dining area</p>
        </div>
        <Utensils />
      </div>
      <div className='flex justify-between gap-6'>

        <StatCard className="h-30 text-green-800 bg-green-200" icon={CircleCheck} count={counts?.available ?? 0}  title='avilable'/>
        <StatCard className="h-30 text-red-500 bg-red-50" icon={Users} count={counts?.occupied ?? 0} title='occupied' />
        <StatCard className="h-30 text-orange-600 bg-orange-200" icon={Bell} count={counts?.needAttention ?? 0} title='need atention'/>
       
      </div>
      <div className='flex justify-between'>
        <h1 className=''>All tables</h1>
        <h3 className='text-lg'>{(counts?.available ?? 0) + (counts?.occupied ?? 0)}</h3>
      </div>
      <div className='grid grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-4'>
        {data?.map((c) => (

          <div
            key={c.id}
            onClick={() => Tableid === c.id}
            className={`
              flex flex-col justify-center items-center gap-3  rounded-lg p-4 
              ${c.status  ? c.needAttention ? "text-orange-600 bg-orange-200" : "text-red-500 bg-red-50" : "text-green-800 bg-green-200"}
              `}
          >

            <Table2 />
            <h1 className='text-black' text-xl>{c.name}</h1>
           <h1>{status(c)}</h1> 

          </div>
        ))}
      </div>
    </div>
  );
}

export default TableActivity;
