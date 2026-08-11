import { useState, useEffect } from "react";

export default function Choices()
{
	const [data, setData] = useState([])

	useEffect(() => {
			fetch('/cuisines.json').then((data) => data.json()).then((json) => {setData(json)});
	  }, []);

	  return (
	  <div className="bg-black grid  m-6 grid-flow-col gap-2">
		{
			data.map(c =>
			<div key={c.id} className="bg-amber-200 w-40">
				<img src={c.image} alt={c.title} className="w-full h-40 bg-center bg-cover"/>
				<p className="">{c.title}</p>
			</div>
			)
			}
	  </div>
	  );
	
}