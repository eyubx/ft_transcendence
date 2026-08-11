import { useState, useEffect } from "react";

export function Choices()
{
	const [data, setData] = useState([])

	useEffect(() => {
			fetch('/cuisines.json').then((data) => data.json()).then((json) => {setData(json)});
	  }, []);

	  return (
	  <div className="bg-black grid  grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3 w-full">
		{
			data.map(c =>
			<div key={c.id} className="bg-amber-200 w-50 ">
				<img src={c.image} alt={c.title} className="shadow-none"/>
				<p className="font-bold text-4xl flex items-center justify-center">{c.title}</p>
			</div>
			)
			}
	  </div>
	  );
	
}
// export function Cart() {
//   return (
//     <div className="bg-amber-500 border-1 p-4 rounded-2xl  justify-center">
//       <div className="flex font-bold text-2xl text-white  justify-center gap-8 bg-amber-200">
//         <button className="hover:bg-gray-600 p-4 bg-gray-500 rounded-full">
//           Take Away
//         </button>
//             <button className="hover:bg-gray-600 p-4 bg-gray-500 rounded-full">
//             Dine in
//             </button>
//         </div>
//         <h1 className="font-bold p-3 text-2xl">My Orders</h1>
//         <div>
//             <img src="/pizza.jpeg" alt="" className="w-20" />
//             <div className="flex gap-2">
//             <button>-</button>
//             <p>0</p>
//             <button>+</button>
//             </div>
//       </div>
//       <div>
//         <div className="flex justify-between">
//           <h2 className="font-bold text-2xl">Total Amount</h2>
//           <p className="font-bold text-2xl">prcie</p>
//         </div>
//         <button className="p-2 text-2xl font-bold bg-amber-600 w-full rounded-full">
//           Order
//         </button>
//       </div>
//     </div>
//   );
// }
export default function Food() {
  return (
    <div className="flex justify-between gap-2  rounded-xl mx-6">
      <Choices />
    </div>
  );
}
