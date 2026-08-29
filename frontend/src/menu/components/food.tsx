import { useState, useEffect } from "react";

export default function Food()
{
	const [data, setData] = useState([])
	const [open, setOpen] = useState(false);


	useEffect(() => {
			fetch('/cuisines.json').then((data) => data.json()).then((json) => {setData(json)});
	  }, []);

	  return (
	  <div className="grid xl:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 m-6 gap-4">
		{
			data.map(c =>
			<div key={c.id} onClick={() => setOpen(true)} className="w-full flex flex-col p-6 items-center hover:scale-90 duration-500 rounded-2xl justify-center border-2 rounded-1xl focus:outline-2 focus:outline-offset-2">
				<img src={c.image} alt={c.title} className="w-60 h-50  object-center"/>
				<p className="font-extrabold text-4xl p-4 ">{c.title}</p>
			</div>
			)
			}
		{open && (
			<div className="w-1 h-full bg-black">
				<h1>hey there </h1>
			</div>
		)

		}
	  </div>
	  );
	
}