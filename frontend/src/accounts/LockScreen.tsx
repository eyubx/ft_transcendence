import { useParams } from "react-router";
import { useState, type JSX } from "react";

const NumPad = (): JSX.Element => {
    return <></>
}


const LockScreen = (): JSX.Element => {
    const { id } = useParams();
    const [pinCode, setPinCode] = useState<string[]>([])
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6">
            <div className="w-full max-w-xs flex flex-col items-center gap-6">
                <img className="w-40 md:w-64 h-auto" alt="Logo" src="/images/Logo.png" />
                <p>Enter your 4-digit PIN</p>

            </div>

        </div>
    )
}
export default LockScreen;