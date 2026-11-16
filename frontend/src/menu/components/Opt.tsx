
import { api } from "@/app/lib/http";
import { useEffect, useState } from "react";
import type { SupplementProduct, props } from "../types/types";


export function Opt({
  fid,
  setselectedChoices
}: props) {
  const [opt, setOpt] = useState<Record<string, SupplementProduct[]>>({});

  useEffect(() => {
    api.get(`/menu/products/${fid}/supplementproduct`).then(r => setOpt(r.data));
  }, []);

  const toggleId = (option: SupplementProduct) => {
    setselectedChoices(prev =>
      prev.includes(option)
        ? prev.filter(item => item !== option)
        : [...prev, option]
    );
  };

  return (
    <div className="flex flex-col max-h-100 overflow-y-auto overflow-x-hidden gap-5 ">
      {Object.entries(opt).map(([type, supp]) => (
        <div key={type} className="">

          <div key={type} className="flex flex-col gap-2  ">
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
