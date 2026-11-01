
import { api } from "@/app/lib/http";
import { useEffect, useState } from "react";

type SupplementProduct = {
  id: number;
  price: number;
  type: string
  supp: {
    id: number;
    title: string;
    type: string;
  };
};

export function Opt({
  fid,
  setselectedChoices,
}) {
  const [opt, setOpt] = useState<SupplementProduct[]>([]);
  
  useEffect(() => {
    api.get(`/menu/products/${fid}/supplementproduct`).then(r => setOpt(r.data));
  }, []);
  console.log("opt : \n\n\n\n");
  console.log(opt);
  console.log("\n\n\n\n");

  const toggleId = (option: SupplementProduct) => {
    setselectedChoices(prev =>
      prev.includes(option)
        ? prev.filter(item => item !== option)
        : [...prev, option]
    );
  };

  return (
    <div className="flex flex-col gap-5">
      {Object.entries(opt).map(([type, supp]) => (
        <div key={type} className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold">
            {type}
          </h3>

          {supp.map((option) => (
            <label
              key={option.id}
              className="flex cursor-pointer items-center
                       justify-between rounded-lg border p-3
                       hover:bg-orange-50"
            >
              <div className="flex  overflow-auto items-center gap-3">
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
      ))}
    </div>
  );
}

export default Opt;
