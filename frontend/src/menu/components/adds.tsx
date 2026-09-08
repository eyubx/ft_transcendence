import avatara5 from "/avatara5.jpeg";

function Adds() {
  return (
      <div className=" bg-white flex  items-center justify-between border m-6 rounded-2xl">
        <img
          src={avatara5}
          alt=""
          className="h-60 rounded-2xl object-cover"
        />
        <h1 className="md:text-4xl xl:text-8xl">
          <span className="font-extrabold font-mono">You live </span> to{" "}
          <span className="font-bold font-mono">eat Not</span> eat{" "}
          <span className="font-bold font-mono"> to live </span>
        </h1>
      </div>
  );
}
export default Adds;
