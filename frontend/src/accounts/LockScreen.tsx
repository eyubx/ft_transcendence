import { Link, Navigate, useNavigate, useParams } from "react-router";
import { useEffect, useState, type JSX } from "react";
import { ArrowLeft, Circle, Delete, X } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { cn } from "cn";
import { isAxiosError } from "axios";
import { useAuthStore } from "./authStore";
import type { ApiError } from "./types";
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
            <span className="text-3xl sm:text-4xl leading-none font-semibold text-gray-700">{digit}</span>
        </Button>
    )
}

const LockScreen = (): JSX.Element => {
    const { id } = useParams();
    const targetId = Number(id);
    const navigate = useNavigate();
    const accounts = useAuthStore((s) => s.accounts);
    const [pinCode, setPinCode] = useState("");
    const [pinError, setPinError] = useState("");

    const pressDigit = (d: string) => {
        setPinError("");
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
        let active = true;
        action.then(() => {
            if (!active) return;
            const u = useAuthStore.getState().user;
            if (u) navigate(defaultRoute(u.role), {replace: true})
        }).catch((error: unknown) => {
            if (!active) return;
            const data = isAxiosError<ApiError>(error) ? error.response?.data : undefined;
            if (data?.error === "PIN_ERROR") {
                setPinError("Incorrect PIN. Try again.");
            } else if (data?.error === "ACCOUNT_LOCKED") {
                setPinError("Too many incorrect PIN attempts. Sign in with your password.");
            } else {
                setPinError(data?.message || data?.error || "Unable to unlock the account. Try again.");
            }
            setPinCode("");
        });

        return () => {
            active = false;
        }
    }, [pinCode, navigate, targetId]);

    const user = useAuthStore((s) => s.user);
    const account = accounts.find((a) => a.id === targetId);


    if (!account) {
        return <Navigate to="/accounts/switch" replace />;
    }

    if (user && user?.id === targetId && !user.isPinLocked) {
        return <Navigate to={defaultRoute(user.role)} replace/>;
    }

    return (
        <div className="select-none min-h-screen flex flex-col items-center justify-center px-6">
            <div className="w-full max-w-sm flex flex-col items-center gap-6">
                <img className="w-40 md:w-64 h-auto" alt="Logo" src="/images/Logo.png" />
                <h1 className="w-full text-center text-lg text-gray-700">
                    Enter the 4-digit PIN for <span className="font-semibold wrap-anywhere">@{account.username}</span>
                </h1>


                <div className={cn("relative min-w-2/3 grid grid-cols-4 place-items-center mb-12")}>
                    {[0, 1, 2, 3].map(i => (
                        <PinDot key={i} filled={pinCode.length > i} />
                    ))}
                    {pinError && <p role="alert" className="absolute inset-x-0 top-full mt-2 text-center text-sm text-destructive">{pinError}</p>}
                </div>

                <div className="w-full max-w-[18rem] md:max-w-xs mx-auto grid grid-cols-3 gap-3 md:gap-4 place-items-center">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((item, idx) =>
                        <NumDigit key={idx} digit={item} onPress={pressDigit} />
                    )}
                    <X onClick={() => setPinCode("")} size={32} />
                    <NumDigit digit={"0"} onPress={() => pressDigit("0")} />
                    <Delete onClick={pressDelete} size={32} />

                </div>

                <Link to="/accounts/switch" replace className="inline-flex items-center gap-2 text-sm text-gray-700 hover:underline">
                    <ArrowLeft className="size-4" />
                    Not you ? back to account switcher.
                </Link>
            </div>
        </div>
    )
}
export default LockScreen;