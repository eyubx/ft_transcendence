import Choice  from "./choice";
function Choicebar(){
    return (
        <div className="bg-amber-700 flex gap-4 justify-center">
            <Choice name="All"/>
        </div>
    );
}

export default Choicebar;