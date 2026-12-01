import { toast } from "@/app/components/ui/toast";
import { Button } from '@/app/components/ui/button';
import { api } from '@/app/lib/http';
import { useNavigate } from "react-router";
import { useOrder } from "../store/useOrder";
import { useOrderStatus } from "../store/useOrderStatus";
import { useMutation } from "@tanstack/react-query";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/app/components/ui/dropdown-menu";
import { useAuthStore } from "@/accounts/authStore";
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar";
import { ArrowLeftRightIcon, LogOut, Power, UserRound } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from '@/app/components/ui/alert-dialog';
import { useState } from "react";

function OrderType() {
    const logout = useAuthStore((state) => state.logout);
    const user = useAuthStore((state) => state.user);
    const navigate = useNavigate();
    const { mutateAsync, isPending } = useMutation({
        mutationFn: async () => {
            const res = await api.post(`/menu/tables/session`);
            return res.data;
        },
        onSuccess: () => toast.add({ title: "Takeaway session started", type: "success" }),
        onError: () => toast.add({ title: "Unable to start session", description: "Please try again.", type: "error" })
    })
    const lock = useAuthStore((state) => state.lock);
    const [isLocking, setIsLocking] = useState(false);

    const handleLock = async () => {
        if (!user?.requiresPin || isLocking) return;

        setIsLocking(true);

        try {
            await lock();
        } catch {
            toast.add({
                title: "Couldn't lock your account",
                description: "Please try again.",
                type: "error",
            });
        } finally {
            setIsLocking(false);
        }
    };
    const handleSwitch = () => {
        navigate("/accounts/switch", { replace: true });
    }
    const handleLogout = async () => {
        await logout();
        navigate("/accounts/switch", { replace: true });
    };
    const takeAwaySession = async () => {
        if (isPending) return;
        try {
            const sessionId = String(await mutateAsync());

            useOrderStatus.getState().setSession(sessionId);
            useOrder.setState({ items: [], total: 0, type: "TAKEAWAY", tableId: 0 });
            navigate("/menu/products");
        } catch (error) {
            console.log(error);
        }
    }
    const setUpDinin = () => {
        useOrder.setState({ type: "DINE_IN" });
        navigate("/menu/tables");
    }
    return (
        <div className="flex min-h-dvh flex-col bg-[#F8FAFC]">
            <main className="flex flex-1 flex-col items-center justify-center gap-10 px-4 py-16 sm:text-xl md:flex-row md:text-2xl lg:text-4xl">
                <div className="fixed top-4 right-5 flex items-center gap-3">
                    <Button
                        variant="outline"
                        size="icon"
                        title={user?.requiresPin ? "Lock screen" : "Set up a PIN in profile settings to lock the screen"}
                        disabled={!user?.requiresPin || isLocking}
                        className="size-10 cursor-pointer rounded-full bg-white text-red-500 hover:bg-red-50 hover:text-red-800 sm:size-12"
                        onClick={handleLock}
                    >
                        <Power aria-hidden="true" className="size-5" />
                    </Button>
                    <DropdownMenu>
                        <DropdownMenuTrigger aria-label="Account menu" render={<Button variant="ghost" size="icon" className="size-10 cursor-pointer rounded-full sm:size-12">
                            <Avatar className="size-full">
                                <AvatarImage src={user?.avatar} alt="Chef Profile Picture" />
                                <AvatarFallback>{user?.firstName.charAt(0).toUpperCase()}{user?.lastName.charAt(0).toUpperCase()}</AvatarFallback>
                            </Avatar>
                        </Button>} />
                        <DropdownMenuContent className={`min-w-50 mt-2`}>
                            <DropdownMenuGroup>
                                <DropdownMenuItem className={`text-nowrap`} onClick={() => navigate("/profile")}> <UserRound /> Profile</DropdownMenuItem>
                                <DropdownMenuItem className={`text-nowrap`} onClick={() => handleSwitch()}> <ArrowLeftRightIcon /> Switch account</DropdownMenuItem>
                                <DropdownMenuItem className={`text-nowrap`} variant="destructive"
                                    onClick={() => handleLogout()} > <LogOut />LogOut</DropdownMenuItem>
                            </DropdownMenuGroup>

                        </DropdownMenuContent>

                    </DropdownMenu>
                </div>
                <AlertDialog>
                    <AlertDialogTrigger render={
                        <button className="border cursor-pointer text-white bg-orange-600 py-5 min-w-1/3 font-semibold rounded-md">Take Away</button>
                    } />
                    <AlertDialogContent>
                        <AlertDialogTitle>Confirm takeaway order</AlertDialogTitle>
                        <AlertDialogDescription>Your order will be prepared for takeaway instead of dining in. Would you like to continue?</AlertDialogDescription>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction disabled={isPending} onClick={takeAwaySession}>Confirm takeaway</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
                <AlertDialog>
                    <AlertDialogTrigger render={
                        <button className="border cursor-pointer bg-orange-600 text-white py-5 min-w-1/3 font-semibold rounded-md">Din In</button>
                    } />
                    <AlertDialogContent>
                        <AlertDialogTitle>Confirm dine-in order</AlertDialogTitle>
                        <AlertDialogDescription>Your order will be served at your table instead of being prepared for takeaway. Would you like to continue?</AlertDialogDescription>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction disabled={isPending} onClick={setUpDinin}>Confirm dine-in</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </main>
            <footer className="border-t border-slate-200 px-4 py-4">
                <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
                    <a className="rounded-sm underline-offset-4 hover:text-slate-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2" href="/privacy-and-policy">
                        Privacy Policy
                    </a>
                    <a className="rounded-sm underline-offset-4 hover:text-slate-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2" href="/terms-of-service">
                        Terms of Service
                    </a>
                </nav>
            </footer>
        </div>
    );
}

export default OrderType;
