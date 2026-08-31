import { useState, useEffect } from "react";
import avatara5 from "/avatara5.jpeg";


export default function Food() {
	const [data, setData] = useState([])
	const [food, setFood] = useState([])
	const [selectedId, setSelectedId] = useState(1)
	const [open, setOpen] = useState(false);
	const handleOpen = (bl) => {
		setOpen(bl);
	};

	const sId = (i) => {
		setSelectedId(i);
	};
	const selectedFoods = food.filter((food) => food.cuisineId === selectedId);
	useEffect(() => {
		fetch('/cuisines.json').then((data) => data.json()).then((json) => { setData(json) });
	}, []);
	useEffect(() => {
		fetch('/foods.json').then((food) => food.json()).then((json) => { setFood(json) });
	}, []);
	if (!open)
		return (

			<div>
				<div className=" m-6 flex items-center border-1 rounded-2xl">
					<img src={avatara5} alt="wemen eating" className="h-40 rounded-2xl object-cover	" />
					<h1 className="xl:text-7xl lg:text-3xl md:text-3xl sm:text-3xl m-0"><span className="font-extrabold font-mono">Y'oure live </span> to <span className="font-bold font-mono">eat  Not</span> eat <span className="font-bold font-mono"> to live </span></h1>
				</div>
				<div className="grid 2xl:grid-cols-5 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 m-6 gap-4">
					{
						data.map(c =>
							<div key={c.id} onClick={() => { handleOpen(true); sId(c.id); }} className="w-full flex flex-col p-6 items-center hover:scale-90 duration-500 rounded-2xl justify-center border-2 rounded-1xl focus:outline-2 focus:outline-offset-2">
								<img src={c.image} alt={c.title} className="w-60 h-50  object-center" />
								<p className="font-extrabold text-4xl p-4 ">{c.title}</p>
							</div>
						)
					}
				</div>
			</div>
		);
	return (
		<div className="m-6 flex rounded-2xl border-1">
			<div className="grid xl:grid-cols-4 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 m-6 gap-4 w-full">
				{
					selectedFoods.map(c =>
						<div key={c.id} className="w-full flex flex-col p-6 items-center  rounded-2xl justify-center border-2 rounded-1xl focus:outline-2 focus:outline-offset-2">
							<img src={c.image} alt={c.name} className="w-40 h-40  object-center" />
							<div className="flex border-1 rounded-full p-2 bg-amber-300 justify-between font-bold text-xl w-full">
								<p>{c.name}</p>
							</div>
							<p>{c.description}</p>
							<div className="flex w-full justify-between border-1">
								<p>{c.price} MAD</p>
								<button className="m-2 rounded-full bg-amber-500 text-2xl  font-bold cursor-pointer"> +</button>
							</div>
						</div>
					)
				}
			</div>
		</div>
	);
}