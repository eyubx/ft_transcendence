import { useEffect, useState } from "react";

function DigitalClock({className=""}) {
	const [time, setTime] = useState(new Date());

	useEffect(() => {
		const interval = setInterval(() => {
			setTime(new Date());
		}, 1000);

		return () => clearInterval(interval);
	}, []);

	return (
		<div className={className}>
			{time.toLocaleTimeString("fr-MA", {
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit",
				hour12: false,
			})}
		</div>
	);
}

export default DigitalClock