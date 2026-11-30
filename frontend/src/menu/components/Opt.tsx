
import { api } from "@/app/lib/http";
import type { SupplementProduct, props } from "../types/types";
import { useSupplement } from "../store/useSupplement";
import { useQuery } from "@tanstack/react-query";

export function Opt({
  fid
}: props) {

  const { toggleId } = useSupplement();

  const { data } = useQuery({
    queryKey: ["supplemet", fid],
    queryFn: async () => {

      const res = await api.get<Record<string, SupplementProduct[]>>(`/menu/products/${fid}/supplementproduct`);
      return res.data;
    }
  }
  )



  return (
    <div className="flex flex-col gap-5">
      {Object.entries(data ?? {}).map(([type, supp]) => (
        <div key={type} className="flex flex-col gap-2">
          <h3 className="wrap-break-word text-lg font-semibold">
            {type}
          </h3>

          {supp.map((option: SupplementProduct) => (
            <label
              key={option.id}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border p-3 hover:bg-orange-50"
            >
              <div className="flex min-w-0 items-center gap-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 shrink-0 accent-orange-500"
                  name={type}
                  value={option.id}
                  onChange={() => toggleId(option)}
                />

                <span className="wrap-break-word min-w-0">{option.supplement.title}</span>
              </div>

              <span className="shrink-0 whitespace-nowrap font-medium text-orange-500">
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
