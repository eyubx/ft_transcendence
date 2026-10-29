
import { api } from "@/app/lib/http";
import { useEffect, useState } from "react";

type SupplementProduct = {
  id: number;
  price: number;
  supplement: {
    id: number;
    title: string;
    type: string;
  };
};

// type OptProps = {
// fid: number;
// setselectedChoices: Dispatch<SetStateAction<SupplementProduct[]>>;
// selectedChoices: SupplementProduct[];
// };

export function Opt({
  fid,
  setselectedChoices,
}) {
  const [opt, setOpt] = useState<SupplementProduct[]>([]);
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
  const groupedOpt = opt.reduce<Record<string, SupplementProduct[]>>((groups, option) => {
    const type = option.supplement.type;
    groups[type] ??= [];
    groups[type].push(option);
    return groups;
  }, {});
  return (
    <div className="flex flex-col gap-5">
      {Object.entries(groupedOpt).map(([type, options]) => (
        <div key={type} className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold">
            {type}
          </h3>

          {options?.map((option) => (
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

                <span>{option.supplement.title}</span>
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
