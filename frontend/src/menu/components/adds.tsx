import avatara5 from "/avatara5.jpeg";

function Adds() {
  return (
    <div className=" m-6 flex items-center justify-between  border-1 rounded-2xl">
		<img src={avatara5} alt="wemen eating" className="h-50 rounded-2xl object-contain " />
		<h1 className="text-4xl px-5"><span className="font-bold font-mono">Y'oure live </span> to <span className="font-bold font-mono">eat  Not</span> eat <span className="font-bold font-mono"> to leave </span></h1> 
    </div>
  );
}
export default Adds;
