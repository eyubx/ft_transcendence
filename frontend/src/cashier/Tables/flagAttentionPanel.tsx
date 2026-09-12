import { CircleAlert } from "lucide-react";


export default function FlagAttentionPanel() {
  return (
    <div className="flex flex-row items-center justify-between ">
      <div className="flex flex-row items-center justify-start gap-2 pl-4">
        <span className=" bg-red-500 rounded-full  flex items-center justify-center w-6 h-6 ">
          <CircleAlert className="text-white w-4 h-4 " />
        </span>
        <p className="text-red-600 font-geist font-bold text-sm">
          Check requested
        </p>
      </div>

      <span className="text-white font-geist font-bold text-sm bg-red-500 text-center m-3 mr-2 p-2.5 rounded-full">
        Resolved
      </span>
    </div>
  );
}
