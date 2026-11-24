import { Button } from '@/app/components/ui/button';
import { api } from '@/app/lib/http';
import { Outlet, useNavigate } from "react-router";
import { useOrder } from "../store/useOrder";
import { useMutation } from "@tanstack/react-query";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/app/components/ui/dropdown-menu";
import { useAuthStore } from "@/accounts/authStore";
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar";
import { ArrowLeftRightIcon, LogOut, UserRound } from "lucide-react";
function OrderType() {
    const logout = useAuthStore((state) => state.logout);
    const user = useAuthStore((state) => state.user);
    const { dinIn, takeAway } = useOrder();
    const navigate = useNavigate();
    const { mutateAsync } = useMutation({
        mutationFn: async () => {
            const res = await api.post(`/menu/tables/session`);
            return res.data;
        }
    })
    const handleSwitch = () => {
        navigate("/accounts/switch", { replace: true });
    }
    const handleLogout = async () => {
        try {
            await logout();
        } catch {
            // The store clears the session even when the request fails.
        }
        navigate("/accounts/switch", { replace: true });
    };
    const takeAwaySession = async () => {
        try {
            const sessionId = await mutateAsync();

            localStorage.setItem('sessionId', sessionId);
            navigate("/menu/products");
            takeAway();
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div className="min-w-screen h-screen bg-orange-50 flex items-center sm:text-xl md:text-2xl lg:text-4xl justify-center  gap-10">
            <div className="fixed top-5 right-5 flex items-end justify-end">
                <DropdownMenu >
                    <DropdownMenuTrigger className="" render={<Button variant="ghost" size="icon" className="rounded-full cursor-pointer">
                        <Avatar className="size-10 sm:size-12">
                            <AvatarImage src={user?.avatar} alt="Chef Profile Picture" />
                            <AvatarFallback>{user?.firstName.charAt(0).toUpperCase()}{user?.lastName.charAt(0).toUpperCase()}</AvatarFallback>
                        </Avatar>
                    </Button>} />
                    <DropdownMenuContent>
                        <DropdownMenuGroup>
                            <DropdownMenuItem onClick={() => navigate("/profile")}> <UserRound /> Profile</DropdownMenuItem>
                            <DropdownMenuItem variant="destructive"
                                onClick={() => handleLogout()} > <LogOut />LogOut</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleSwitch() }> <ArrowLeftRightIcon/> Switch account</DropdownMenuItem>
                        </DropdownMenuGroup>

                    </DropdownMenuContent>

                </DropdownMenu>
            </div>

            <button onClick={() => { navigate("/menu/tables"); dinIn(); }} className="border bg-orange-600 text-white  p-8 w-1/4 font-semibold rounded-2xl">Din In</button>
            <button onClick={takeAwaySession} className="border text-white bg-orange-600 p-8 w-1/4 font-semibold rounded-2xl">Take Away</button>
        </div>
    );
}

export default OrderType;