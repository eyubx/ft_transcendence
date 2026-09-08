import { Utensils, ClipboardClock } from "lucide-react";


export default function BoxOrder() {
    return (
    <div className="flex flex-col p-3  bg-[#FFFFFF] rounded-lg w-full  gap-2">
        <div className="flex flex-row justify-between items-center gap-2 w-full ml-1.5">
            <div className="flex flex-row justify-start items-center gap-2">
                <h3 className="font-geist font-bold text-lg">#4008</h3>
                <div className="flex flex-row justify-start items-center gap-1 bg-[#F6C445] rounded-lg p-1.5">
                    <Utensils className="w-4 h-4 text-[#ffffff]" />
                    <span className="font-geist font-regular text-sm text-[#ffffff] ">
                        Table #12
                    </span>
                </div>
            </div>
            {/* time here */}
            <div className="flex flex-row justify-start items-center gap-0.5   p-1.5">
                <ClipboardClock className="w-3 h-3 text-(--color-primary)" />
                <span className="font-geist font-bold text-sm text-(--color-primary) ">
                    12:20
                </span>
            </div>
        </div>
        <div className="flex flex-col justify-start items-start gap-2 w-full ml-1.5 mt-1">
            <span>
                1x Grilled Salmon
            </span>
            <span>
                1x Grilled Salmon
            </span>
        </div>

    </div>
    )
}