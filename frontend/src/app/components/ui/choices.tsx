import couscous from "/src/assets/couscous.jpeg"
export function TypeOfCuisine(){
    return (
    <div className="bg-[url(couscous)]">
        <p className="">moroocen</p>
        <img src={couscous} alt="couscous" />
    </div>
    );
}

export default function Choices(){
    return (
    <div>
        <TypeOfCuisine />
    </div>
    );
}
