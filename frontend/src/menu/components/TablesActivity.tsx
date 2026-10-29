import StatCard from '@/app/components/ui/statcard';
import { useOrderItem } from './store/countstore';
import { useNavigate } from 'react-router';
import { useEffect, useState } from 'react';
import { api } from '@/app/lib/http';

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
  const navigate = useNavigate();
  const { setTable } = useOrderItem();
  const [data, setData] = useState();
  useEffect(() => {

    api.get("/menu/tables").then((res) => setData(res.data));
  }, []);
  const counts = data?.reduce<Tabescount>((count: Tabescount, tables: ResponseTable) => {
    tables.status ? count.occupied++ : count.available++;
    tables.needAttention ? count.needAttention++ : count.needAttention

    return count;
  },
    {
      occupied: 0,
      needAttention: 0,
      available: 0
    })
  const status = (c) =>
    c.status ? c.needAttention ? "NEEDS ATTENTION" : "OCCUPIED" : "AVAILABLE";
  return (
    <div className=" bg-orange-50 min-h-screen min-w-screen text-black flex flex-col gap-10">

      <div className='flex  p-6 shadow justify-between'>
        <div>
          <h1 className='text-4xl font-semibold'>Resturant Tabes</h1>
          <p className='text-lg text-gray-500'>Manage your dining area</p>
        </div>
        <div className='flex font-semibold text-xl gap-6'>
          <StatCard className="bg-white text-emerald-700  border-emerald-700" count={counts?.available ?? 0} title='avilable' />
          <StatCard className="bg-white text-orange-700 border-orange-700" count={counts?.occupied ?? 0} title='occupied' />
          <StatCard className="bg-white text-rose-700 border-rose-700" count={counts?.needAttention ?? 0} title='needAtention' />
        </div>
      </div>

      <main className='p-4 flex flex-col gap-4'>
        <div >
          <div className='flex font-semibold justify-between'>
            <h1 className=' text-4xl'>All tables</h1>
            <h3 className='text-gray-500 mt-auto text-2xl'>{(counts?.available ?? 0) + (counts?.occupied ?? 0)}</h3>
          </div>
          <hr className="border-2 border-black" />
        </div>
        <div className='grid  grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-4'>
          {data?.map((c) => (

            <div
              key={c.id}
              onClick={() => !c.status ? (setTable(c.id) ,navigate("/menu/products")) : null } 
              className={`
              flex flex-col text-white gap-4 border rounded-lg p-4 px-6 
              ${c.status ? c.needAttention ? "border-3 border-rose-500 bg-rose-50" : " border-3 border-orange-500 bg-orange-50" : " border-3 border-emerald-500 bg-green-50"}
              `}
            >
              <div>
                <h4 className='text-gray-500 font-medium'>TABLE</h4>
                <h1 className=' text-3xl text-black font-bold'>{c.name}</h1>
              </div>
              <div className={`flex items-center gap-1 font-semibold ${c.status ? c.needAttention ? "text-rose-700 " : " text-orange-700" : " text-emerald-700"}`}>
                <span className={`w-2 h-2 rounded-full ${c.status ? c.needAttention ? "bg-rose-700" : " bg-orange-700" : " bg-emerald-700"}`}></span>
                <h1>{status(c)}</h1>
              </div>

            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default TableActivity;
