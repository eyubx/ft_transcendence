
import { api } from "@/app/lib/http";
// import { useEffect, useState } from "react";
import type { SupplementProduct, props } from "../types/types";
import { useSupplement } from "../store/useSupplement";
import { useQuery } from "@tanstack/react-query";

export function Opt({
  fid
}: props) {

  const { toggleId } = useSupplement();

  const { data, error } = useQuery({
    queryKey: ["supplemet", fid],
    queryFn: async () => {

      const res = await api.get<Record<string, SupplementProduct[]>>(`/menu/products/${fid}/supplementproduct`);
      return res.data;
    }
  }
  )
  if (error) console.log("error");


  return (
    <div className="flex flex-col overflow-scroll overflow-x-hidden     [&::-webkit-scrollbar]:w-2
    [&::-webkit-scrollbar-track]:bg-gray-100
    [&::-webkit-scrollbar-thumb]:bg-gray-400
    [&::-webkit-scrollbar-thumb]:rounded-full
    [&::-webkit-scrollbar-thumb:hover]:bg-gray-500 h-50 gap-5 ">
      {Object.entries(data ?? {}).map(([type, supp]) => (
        <div key={type} className="  ">

          <div key={type} className="flex flex-col gap-2   ">
            <h3 className="text-lg font-semibold">
              {type}
            </h3>

            {supp.map((option: SupplementProduct) => (
              <label
                key={option.id}
                className="flex cursor-pointer  items-center
            justify-between rounded-lg border p-3
            hover:bg-orange-50"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-orange-500"
                    name={type}
                    value={option.id}
                    onChange={() => toggleId(option)}
                  />

                  <span >{option.supplement.title}</span>
                </div>

                <span className="font-medium text-orange-500">
                  +{option.price} MAD
                </span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Opt;
