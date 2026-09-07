
type TablesProps = {
    id : string;
    numberOrder : number;
    status : string;
    time : string;
    price : number;
};

const tables : TablesProps[] = Array.from({length : 10}, (_, index) => ({
    id : (index + 1).toString(),
    numberOrder : index % 2 === 0 ? (index % 11) + 1 : 4000 + index,
    status : index % 2 === 0 ? "Waiter Requested" : "Ready for pickup",
    time : `${(index % 5) + 1}m ago`,
    price : (index % 10) * 5 + 10,
}));

export default function Tables()
{
    return (
        <div className="flex h-full flex-col  p-4 gap-4" >
            <div className= "w-full h-16 flex flex-row items-center justify-between ">
                <div className="flex flex-col items-start justify-start ">
                    <h2 className="font-geist font-bold  text-3xl text-[#1e293b] ">Table Management</h2>
                    <p className="font-geist font-regular text-base text-[#64748B]">Main Dining Room floor plan and statuses.</p>
                </div>
                <div className="flex h-full flex-row gap-4  justify-center items-center ">
                    <div className=" flex h-11 w-36 justify-center items-center  bg-(--color-avilable) rounded-xl">
                        <p className="font-geist font-semibold text-base text-white">Available (12)</p>
                    </div>
                    <div className=" flex h-11 w-36 justify-center items-center  bg-(--color-occupied) rounded-xl">
                        <p className="font-geist font-semibold text-base text-white" >Occupied (8)</p>
                    </div>
                    <div className=" flex h-11 w-44 justify-center items-center bg-(--color-needsAttention) rounded-xl">
                        <p className="font-geist font-semibold text-base text-white">Needs Attention (2)</p>
                    </div>
                </div>
            </div>
                <div className="bg-amber-700 w-full h-full" >

                </div>

        </div> 
    );
}

