
function TableRowData() {
  return (
    <tr className="border-b border-[#e5e9ec] last:border-b-0">
      <td className="w-1/4 p-4 text-left align-middle  font-medium font-geist text-lg text-[#16232F]">#ORD-34</td>
      <td className="w-1/4 p-4 text-left align-middle  font-medium font-geist text-lg text-[#16232F]">
          <span className="font-geist text-[0.90rem] bg-[#a5570428] font-semibold text-[#A55704] p-3 rounded-lg">
            TakeAway
          </span>
      </td>
      <td className="w-1/4 p-4 text-left align-middle  font-medium font-geist text-lg text-[#16232F]">10:32 AM</td>
      <td className="w-1/4 p-4 text-left align-middle  font-medium font-geist text-lg text-[#16232F]">42.00 MAD</td>
    </tr>
  );
}

export default function TableReportOrder() {
  return (
    <div className="w-full rounded-lg bg-white">
      <section className="m-4 flex flex-row justify-between">
        <h3 className="font-geist text-xl font-semibold text-[#16232F]">Recent Shift Orders</h3>
        {/* {Adding filter of Takway and Dine-in orders} */}
      </section>
      <div className="overflow-x-auto ml-2">
        <table className="w-full table-fixed border-collapse">
          <thead>
            <tr className="border-b border-[#e5e9ec] bg-[#F9FAFB]">
              <th className="w-1/4 p-4 text-left font-geist text-base font-medium text-[#9CA3AF]">Order</th>
              <th className="w-1/4 p-4 text-left font-geist text-base font-medium text-[#9CA3AF]">Type / table</th>
              <th className="w-1/4 p-4 text-left font-geist text-base font-medium text-[#9CA3AF]">Paid at</th>
              <th className="w-1/4 p-4 text-left font-geist text-base font-medium text-[#9CA3AF]">Amount</th>
            </tr>
          </thead>
          <tbody>
            <TableRowData />
            <TableRowData />
            <TableRowData />
            <TableRowData />
            <TableRowData />
          </tbody>
        </table>
          <div className="flex flex-col items-stretch justify-between gap-3 border-t border-[#E2E2E2] px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <div className="text-left font-geist text-sm font-medium text-[#58606A] sm:text-[0.95rem]">
            Page {2} of {3}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              // onClick={goToPrevious}
              // disabled={safePage === 1}
              className="w-full rounded-lg border border-[#D7D7D7] bg-white px-4 py-2 font-geist text-sm font-medium text-[#1D2430] transition enabled:active:bg-[#F1F3F5] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:text-[0.9rem]"
            >
              Previous
            </button>

            <button
              type="button"
              // onClick={goToNext}
              // disabled={safePage === totalPages}
              className="w-full rounded-lg bg-[#FF5A36] px-4 py-2 font-geist text-sm font-medium text-white transition enabled:active:bg-[#e3372e] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:text-[0.9rem]"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
