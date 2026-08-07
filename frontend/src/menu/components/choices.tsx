import type { GetScrollRestorationKeyFunction } from "react-router";

interface p{
    img :string;
    name : string;
    price: string;
    discription: string;

}
export function TypeOfCuisine(obj : p){
    return (
    <div className=" bg-[url(`${obj.img}`)] bg-no-repeat bg-cover bg-center">
        <p className="">mal limag mabatch tkhdm walakin rnsawb mha db</p>
    </div>
    );
}

export function Cuisines(){
    return (
    <div className="flex gap-3">
        <TypeOfCuisine img="@/menu/assets/couscous.jpeg" />

    </div>
    );
} 

export function Cart(){
    fetch('frontend/src/menu/components/cuisines.json').then((res) => res.json()).then((json) => {console.log(json)});
    return (
        <div className="bg-amber-500">
            <p>chi 9alwa</p>
        </div>
    );
}
export default function Body(){
    return (
    <div className="flex justify-between gap-10 bg-amber-200 rounded-xl mx-6">
       <Cuisines/>
       <Cart/>
    </div>
    );
}
