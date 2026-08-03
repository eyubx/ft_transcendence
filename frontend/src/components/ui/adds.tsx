import pizza  from "/src/assets/pizza.jpeg";


function Adds() {

    return (
        <div className=" m-6 rounded-2xl flex item-center bg-linear-900 bg-blend-luminosity from-red-900== to-red-900 justify-between">
            <div className="flex flex-col  gap-9 p-5">
                <h4 className="text-white bg-orange-600 w-40 p-2 rounded-4xl font-bold">Lmited Time Offer</h4>
                <div className="flex gap-4">
                    <h1 className="text-orange-600 text-6xl font-bold ">44.00DH</h1>
                    <h1 className="text-gray-500 text-3xl line-through  pt-6 ">50.00DH</h1>
                    <h5 className=" bg-green-400 text-white mt-9 font-bold rounded-full px-3">-12%</h5>
                </div>
                <p className="text-gray-500 w-70">Freshly baked, loaded with premium ingredients, and made with love. Order today and savor every bite!</p>
                <button className="text-white bg-orange-600 w-39 p-2 rounded-4xl font-bold">Order now ➜ </button>
            </div>
            <img src={pizza} alt="pizza" className=" rounded-full w-90"/>
        </div>
    );
}

export default Adds;