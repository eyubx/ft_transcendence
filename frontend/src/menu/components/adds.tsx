import pizza from "/pizza.jpeg";

function Adds() {
  return (
    <div className="m-6 rounded-2xl flex items-center bg-gradient-to-r from-red-950 to-orange-950 justify-between overflow-hidden shadow-xl">
      <div className="flex flex-col gap-6 p-6 max-w-xl">
        <span className="text-white bg-orange-600 w-fit px-4 py-2 rounded-full font-bold text-center text-sm tracking-wide">
          Limited Time Offer
        </span>
        <div className="flex items-baseline gap-4 flex-wrap">
          <h1 className="text-orange-500 text-5xl md:text-6xl font-black tracking-tight">
            44.00DH
          </h1>
          <h2 className="text-gray-400 text-2xl line-through">50.00DH</h2>
          <span className="bg-emerald-500 text-white  font-bold text-xs rounded-full px-2.5 py-1 self-center">
            -12%
          </span>
        </div>
        <p className="text-gray-300 max-w-sm text-sm leading-relaxed">
          Freshly baked, loaded with premium ingredients, and made with love.
          Order today and savor every bite!
        </p>
        <button className="text-white bg-orange-600 hover:bg-orange-700 active:scale-95 transition-all w-fit px-6 py-2.5 rounded-full font-bold shadow-lg shadow-orange-600/20">
          Order now ➜
        </button>
      </div>
      <div className="hidden md:flex p-6 items-center justify-center">
        <img
          src={pizza}
          alt="Pizza promotion"
          className="rounded-full w-80 h-80 object-cover  animate-spin"
        />
      </div>
    </div>
  );
}
export default Adds;
