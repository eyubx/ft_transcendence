
import { OptionIcon } from "lucide-react";
import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { MdOutlineNoEncryptionGmailerrorred } from "react-icons/md";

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
    fetch(`http://localhost:8080/api/menu/products/${fid}/supplementproduct`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch supplements");
        return res.json();
      })
      .then((json) => setOpt(json))
      .catch(console.error);
  }, [fid]);

const toggleId = (option : SupplementProduct) => {
  setselectedChoices(prev =>
    prev.includes(option)
      ? prev.filter(item  => item !== option)
      : [...prev, option]
  );
};
  const groupedOpt = Object.groupBy(
    opt,
    (option) => option.supplement.type
  );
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

                <span>{option.supplement.id}</span>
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
