import { Avatar, AvatarImage } from "@/app/components/ui/avatar";
import { Button } from "@/app/components/ui/button";
import { cn } from "cn";
import { Plus } from "lucide-react";
import type { ComponentProps, JSX } from "react";
import { useNavigate, Navigate } from "react-router";
import {useAuthStore} from "@/accounts/authStore.ts";
import type { Account } from "./types";


type AccountCardProps = ComponentProps<"div"> & { account: Account, className?: string };


const AccountCard = ({ account, className, ...props }: AccountCardProps) => {
    console.log(account.avatarPath);
    
    return (
        <div {...props} className={cn("w-32 h-32 rounded-full ring-1 ring-gray-400 cursor-pointer hover:ring-gray-600 hover:animate-pulse", className)}>
            <Avatar className="w-32 h-32">
                <AvatarImage src={account.avatarPath} />
            </Avatar>
        </div>
    )
}



const AccountSwitcher = (): JSX.Element => {
    const navigate = useNavigate();
    const { accounts, switchAccount } = useAuthStore();
    if (accounts.length === 0) {
        return <Navigate to={"/accounts/login"} />
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6">
            <div className="w-full max-w-6xl flex flex-col items-center gap-12">
                <img className="w-64 md:w-64 h-auto" alt="Logo" src="/images/Logo.png" />
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 items-center" >
                    {
                        accounts.map(
                            (account) => <AccountCard
                                key={account.id}
                                account={account}
                                onClick={async () => {
                                    if (account.requiresPin) {
                                        navigate(`/accounts/${account.id}/unlock`);
                                        return ;
                                    }
                                    try {
                                        await switchAccount(account.id);
                                        queryClient.clear();
                                        navigate(defaultRoute(res.role), { replace: true });
                                    } catch (error) {
                                        // to change later...
                                        console.error("Error switching account:", error);
                                    }
                                }}
                            />
                        )

                    }
                    <div className="w-32 h-32">
                        <Button
                            className="size-32 text-gray-700 bg-gray-300 hover:bg-gray-400 rounded-full ring-1 ring-gray-400 hover:ring-gray-600"
                            onClick={() => navigate("/accounts/login")}
                            
                        >
                            <Plus strokeWidth={3} className="size-16 font-bold" />
                        </Button>
                    </div>
                </div>

            </div>
        </div>
    )
}



export default AccountSwitcher;