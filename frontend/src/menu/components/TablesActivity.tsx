import StatCard from '@/app/components/ui/statcard';
import { useOrder } from '../store/useOrder';
import { useOrderStatus } from '../store/useOrderStatus';
import { useNavigate } from 'react-router';
import { api } from '@/app/lib/http';
import { ForkKnife } from 'lucide-react';
import { useMutation, useQuery } from '@tanstack/react-query';
import type { ResponseTable } from '../types/types';

function TableActivity() {
  const navigate = useNavigate();

  const { mutateAsync, error: sessionError, isPending } = useMutation({
    mutationFn: async (id: number) => {
      const res = await api.post(`/menu/tables/${id}/session`);
      return res.data;
    }
  })

  console.log(sessionError)
  const update = async (id: number) => {
    if (isPending) return;
    try {
      const sessionId = String(await mutateAsync(id));
      console.log("zakaria->sessionId : ", sessionId);
      useOrderStatus.getState().setSession(sessionId);
      useOrder.setState({ items: [], total: 0, type: "DINE_IN", tableId: id });
      navigate("/menu/products");
    } catch (error) {
      console.error(error);

    }
  }

  const { data, error, isLoading } = useQuery<ResponseTable[]>({
    queryKey: ["tables"],
    queryFn: async () => {
      const res = await api.get("/menu/tables/");
      return res.data;
    },
  });

  if (error) console.log("error");
  if (isLoading) console.log("Loading");

  const counts = data?.reduce((count, tables) => {
    if (tables.status) count.occupied++;
    else count.available++;
    if (tables.needAttention) count.needAttention++;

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
              onClick={() => (!c.status && !isPending ? update(c.id) : null)}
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
