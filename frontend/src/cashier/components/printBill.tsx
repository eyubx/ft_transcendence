import Bill from './bill';
import { Printer } from "lucide-react";
import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import type {RestaurantBill} from "@/cashier/interface/restaurantBill"

export default function PrintBill(props : RestaurantBill) {

    const Billref = useRef<HTMLDivElement>(null);
    const handlePrint = useReactToPrint({
        contentRef: Billref,
        documentTitle: `Bill-${props.name}`,
        pageStyle: `
      @page {
        size: 80mm 200mm;
        margin: 0;
      }

      @media print {
        html, body {
          margin: 0 !important;
          padding: 0 !important;
        }

        .receipt {
          width: 80mm;
          padding: 3mm;
          box-sizing: border-box;
          font-size: 12px;
          color: black;
        }
      }
    `,
    })
    return (
        <>
            <button
             type="button" 
             onClick={() => handlePrint()}
             className="cursor-pointer flex flex-row gap-2 items-center justify-center rounded-lg border border-[#C43E18] px-4 py-4 w-full ">
                <Printer className="text-[#450C3F] w-4 h-4" />
                <p className="font-geist text-sm font-semibold text-[#450C3F]">Print bill</p>
            </button>
        <div className="absolute left-[-11000000000px]">
            <div ref={Billref}>
                <Bill {...props}/>
            </div>
        </div>
        </>
    )
}

