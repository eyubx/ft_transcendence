import StatCard from '@/app/components/ui/statcard';
import { useOrder } from '../store/useOrder';
import { useNavigate } from 'react-router';
import { api } from '@/app/lib/http';
import { ForkKnife } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

type ResponseTable = {
  id: number,
  name: string,
  status: boolean,
  needAttention: boolean,
}

function TableActivity() {
  const navigate = useNavigate();
  const { setTable } = useOrder();

  const update = async  (id : number) => 
  {
    try {

      const res =   await api.post(`/menu/tables/${id}/session`); 
      console.log("vabigate");
      navigate("/menu/products");
      // i have to reserve the table and crate a session for that client in the same time
      return res.data;
    }
    catch (error) {
      console.log("catch : ");
      console.log(error);

    }
  }
  const fetchtables = async () => {
    const res = await api.get("/menu/tables/");
    return res.data;
  }
  const { data, error, isLoading } = useQuery<ResponseTable[]>({
    queryKey: ["tables"],
    queryFn: fetchtables,
    
  });

  if (error) console.log("error");
  if (isLoading) console.log("Loading");

  const counts = data?.reduce((count, tables) => {
    tables.status ? count.occupied++ : count.available++;
    tables.needAttention ? count.needAttention++ : count.needAttention

    return count;
  },
    {
      occupied: 0,
      needAttention: 0,
      available: 0
    })
  const status = (c: ResponseTable) =>
    c.status ? c.needAttention ? "NEEDS ATTENTION" : "OCCUPIED" : "AVAILABLE";
  return (
    <div className=" bg-orange-50 min-h-screen min-w-screen text-black flex flex-col gap-10">

      <div className='flex  p-6 shadow justify-between'>
        <div>
          <h1 className='text-4xl font-semibold'>Resturant Tabes</h1>
          <p className='text-lg text-gray-500'>Manage your dining area</p>
        </div>
        <div className='flex font-semibold text-xl gap-6'>
          <StatCard className="text-gray-600 bg-[#f3e0cb]" count={counts?.available ?? 0} title='avilable' />
          <StatCard className="bg-[#e96d07] text-white" count={counts?.occupied ?? 0} title='occupied' />
          <StatCard className="bg-[#e3330c] text-white" count={counts?.needAttention ?? 0} title='needAtention' />
        </div>
      </div>

      <main className='p-4 flex flex-col gap-4'>
        <div className='grid  grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-4 '>
          {data?.map((c) => (

            <div
              key={c.id}
              onClick={() => (setTable(c.id), update(c.id)) }
              className={`
              flex flex-col  gap-4 border rounded-lg p-4 px-6 
              ${c.status ? c.needAttention ? "bg-[#e3330c] text-white" : "bg-[#e96d07] text-white" : "text-gray-600  bg-[#f3e0cb]  "}
              `}
            >
              <div className='flex justify-between items-center font-medium text-3xl'>
                <ForkKnife className='size-8' />
                <h1 >{c.name}</h1>
              </div>
              <h1 className='font-semibold'>{status(c)}</h1>

            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default TableActivity;
