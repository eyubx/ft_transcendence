import { toast } from "@/app/components/ui/toast";
import StatCard from '@/app/components/ui/statcard';
import { useOrder } from '../store/useOrder';
import { useOrderStatus } from '../store/useOrderStatus';
import { useNavigate } from 'react-router';
import { api } from '@/app/lib/http';
import { ForkKnife } from 'lucide-react';
import { useMutation, useQuery } from '@tanstack/react-query';
import type { ResponseTable } from '../types/types';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from '@/app/components/ui/alert-dialog';

function TableActivity() {
  const navigate = useNavigate();

  const { mutateAsync, error: sessionError, isPending } = useMutation({
    mutationFn: async (id: number) => {
      const res = await api.post(`/menu/tables/${id}/session`);
      return res.data;
    },
    onSuccess: () => toast.add({ title: "Table selected", type: "success" }),
    onError: () => toast.add({ title: "Unable to start session", description: "Please try again.", type: "error" })
  })
  console.log(sessionError)
  const update = async (id: number) => {
    if (isPending) return;
    try {
      const sessionId = String(await mutateAsync(id));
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

      <div className='flex flex-col md:flex-row gap-3 p-6 shadow justify-between'>
        <div>
          <h1 className='text-4xl font-semibold'>Resturant Tabes</h1>
          <p className='text-lg text-gray-500'>Manage your dining area</p>
        </div>
        <div className='flex flex-wrap md:flex-nowrap font-semibold text-xl gap-2 '>
          <StatCard className="text-gray-600 bg-[#f3e0cb]" count={counts?.available ?? 0} title='avilable' />
          <StatCard className="bg-[#e96d07] text-white" count={counts?.occupied ?? 0} title='occupied' />
          <StatCard className="bg-[#e3330c] text-white" count={counts?.needAttention ?? 0} title='needAtention' />
        </div>
      </div>

      <main className='p-4 flex flex-col gap-4'>
        <div className='grid  grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-4 '>
          {data?.map((c) => (
            <AlertDialog key={c.id}>
              <AlertDialogTrigger render={

                <button
                disabled={c.status}
                  className={`
                flex flex-col  gap-4 border rounded-md p-4 px-6 
                ${c.status ? c.needAttention ? "bg-[#e3330c] text-white" : "bg-[#e96d07] text-white" : "text-gray-600  bg-[#f3e0cb]  "}
                `}
                >
                  <span className='flex justify-between items-center font-medium text-3xl'>
                    <ForkKnife className='size-8' />
                    <h1 >{c.name}</h1>
                  </span>
                  <h1 className='font-semibold'>{status(c)}</h1>

                </button>
              }/>
              <AlertDialogContent>

                <AlertDialogTitle>
                  Confirm table selection
                </AlertDialogTitle>
                <AlertDialogDescription>You have selected Table {c.name}. Your orders will be served at this table until your session is closed. Would you like to continue?</AlertDialogDescription>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => (!c.status && !isPending ? update(c.id) : null)}>Confirm table</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          ))}
        </div>
      </main>
    </div>
  );
}

export default TableActivity;
