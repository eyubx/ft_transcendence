import { Button } from "./button";
function Adds() {

    return (
        <div className=" bg-yellow-300 flex item-center justify-center">
            <div>
                <h4>Lmited Time Offer</h4>
                <div>
                    <h1>44.00DH</h1>
                    <h4>50.00DH</h4>
                    <h5>-12%</h5>
                </div>
                <p>Freshly baked, loaded with premium ingredients, and made with love. Order today and savor every bite!</p>
                <Button />
            </div>
            <img src="Featured pizza" alt="" />
        </div>
    );
}

export default Adds;