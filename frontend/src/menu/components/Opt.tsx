
import { useState, useEffect } from "react";
import type { Dispatch, SetStateAction } from "react";

type Supplement = {
  id: number;
  title: string;
  price: number;
  type: string;
};

type OptProps = {
  fid: number;
  selectedChoices: Supplement[];
  setselectedChoices: Dispatch<SetStateAction<Supplement[]>>;
};

function Opt({ fid, selectedChoices, setselectedChoices }: OptProps) {
  const [supplements, setSupplements] = useState<Supplement[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchSupplements() {
      try {
        const res = await fetch(
          `http://localhost:8080/api/menu/products/${fid}/supplementproduct`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error("Failed to fetch supplements");
        }

        const json = await res.json();
        setSupplements(json);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
        }
      }
    }

    fetchSupplements();
    return () => controller.abort();
  }, [fid]);

  const grouped = Object.groupBy(
    supplements,
    (supplement) => supplement.type
  );

  function handleChange(option: Supplement, checked: boolean) {
    setselectedChoices((prev) =>
      checked
        ? prev.some((item) => item.id === option.id)
          ? prev
          : [...prev, option]
        : prev.filter((item) => item.id !== option.id)
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {Object.entries(grouped).map(([type, items]) => (
        <div key={type}>
          <h1 className="mb-2 font-bold">{type}</h1>

          <ul className="flex flex-col gap-2">
            {items?.map((option) => (
              <li key={option.id}>
                <label className="flex cursor-pointer items-center justify-between rounded-lg border p-2 hover:bg-gray-100">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={selectedChoices.some(
                        (item) => item.id === option.id
                      )}
                      onChange={(e) =>
                        handleChange(option, e.target.checked)
                      }
                      className="h-4 w-4"
                    />

                    <span>{option.supplement.title}</span>
                  </div>

                  <span className="font-medium">
                    {option.price} MAD
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Opt;
