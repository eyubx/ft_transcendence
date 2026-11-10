import { Navigate, useNavigate, useParams } from "react-router";
import { useEffect, useState, type JSX } from "react";
import { Circle, Delete, X } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { cn } from "cn";
import { api } from "@/app/lib/http";
import { useAuthStore } from "./authStore";
import { defaultRoute } from "@/app/guards/requireRole";


const PinDot = ({ filled = false }) => {
    return (
        <Circle fill={filled ? "orange" : "none"} size={32} />
    )
}

const NumDigit = ({ digit, onPress }: { digit: string, onPress: ((digit: string) => void) }) => {
    if (digit.length !== 1)
        return <div aria-hidden ></div>
    return (
        <Button
            type="button"
            className="w-full aspect-square h-auto p-0 rounded-full border-gray-400 duration-250 hover:bg-gray-300 bg-white"
            onClick={() => onPress(digit)}
        >
            <span className="text-xl sm:text-4xl md:text-6xl font-semibold text-gray-700">{digit}</span>
        </Button>
    )
}

const LockScreen = (): JSX.Element => {
    const { id } = useParams();
    const targetId = Number(id);
    const navigate = useNavigate();
    const accounts = useAuthStore((s) => s.accounts);
    // const { accounts, status, user, restoreSession, unlock } = useAuthStore.getState();

    // console.log(useAuthStore.getState())

    const [pinCode, setPinCode] = useState("");

    const pressDigit = (d: string) => {
        setPinCode(prev => (prev.length < 4 ? prev + d : prev));
    }

    const pressDelete = () => {
        setPinCode(prev => prev.slice(0, -1));
    }



    useEffect(() => {
        const handlePinPress = (event: KeyboardEvent) => {
            if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
            if (/^[0-9]$/.test(event.key)) {
                pressDigit(event.key);
            }
            if (event.key === "Backspace") {
                pressDelete();
            }
        }
        window.addEventListener('keydown', handlePinPress);

        return () => {
            window.removeEventListener('keydown', handlePinPress);
        }
    }, []);

    useEffect(() => {
        if (pinCode.length !== 4) return;
        const {switchAccount, unlock } = useAuthStore.getState();
        const user = useAuthStore.getState().user;
        const action = user?.id === targetId ?
            unlock(pinCode) : switchAccount(targetId, pinCode);
        action.then(() => {
            const u = useAuthStore.getState().user;
            if (u) navigate(defaultRoute(u.role), {replace: true})
        }).catch(() => setPinCode(""));
    }, [pinCode]);



    if (!accounts.some((a) => a.id === targetId)) {
        return <Navigate to="/accounts/switch" replace />;
    }
    const user = useAuthStore((s) => s.user)
    if (user && user?.id === targetId && !user.isPinLocked) {
        console.log("user in lockscreen is", user);
        return <Navigate to={defaultRoute(user.role)} replace/>;
    }

    return (
        <div className="select-none min-h-screen flex flex-col items-center justify-center px-6">
            <div className="w-full max-w-sm flex flex-col items-center gap-6">
                <img className="w-40 md:w-64 h-auto" alt="Logo" src="/images/Logo.png" />
                <h1 className="text-lg text-gray-700">Enter your 4-digit PIN</h1>


                <div className={cn("min-w-2/3 grid grid-cols-4 place-items-center mb-12")}>
                    {[0, 1, 2, 3].map(i => (
                        <PinDot key={i} filled={pinCode.length > i} />
                    ))}
                </div>

                <div className="w-full max-w-[18rem] md:max-w-xs mx-auto grid grid-cols-3 gap-3 md:gap-4 place-items-center">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((item, idx) =>
                        <NumDigit key={idx} digit={item} onPress={pressDigit} />
                    )}
                    <X onClick={() => setPinCode("")} size={32} />
                    <NumDigit digit={"0"} onPress={() => pressDigit("0")} />
                    <Delete onClick={pressDelete} size={32} />

                </div>
            </div>
        </div>
    )
}
export default LockScreen;