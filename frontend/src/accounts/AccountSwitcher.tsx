import { Avatar, AvatarImage } from "@/app/components/ui/avatar";
import { Button } from "@/app/components/ui/button";
import { cn } from "cn";
import { Plus } from "lucide-react";
import type { ComponentProps, JSX } from "react";
import { useNavigate } from "react-router";
import {useAuthStore} from "@/accounts/authStore.ts";

type Account = {
    id: number,
    username: string,
    avatar: string
}

type AccountCardProps = ComponentProps<"div"> & { account: Account; className?: string };


const AccountCard = ({ account, className, ...props }: AccountCardProps) => {
    return (
        <div {...props} className={cn("w-32 h-32 rounded-full ring-1 ring-gray-400 hover:ring-gray-600", className)}>
            <Avatar className="w-32 h-32">
                <AvatarImage src={account.avatar} />
            </Avatar>
        </div>
    )
}

const AccountSwitcher = (): JSX.Element => {
    const navigate = useNavigate();
    const { accounts } = useAuthStore();
    // const accounts = [
    //     { id: 1, username: "ayoubx", avatar: "https://ui-avatars.com/api/?name=A+1" },
    //     { id: 2, username: "ayouby", avatar: "https://ui-avatars.com/api/?name=A+2" },
    //     { id: 3, username: "ayouby", avatar: "https://ui-avatars.com/api/?name=A+3" },
    //     { id: 4, username: "ayouby", avatar: "https://ui-avatars.com/api/?name=A+4" },
    //     { id: 5, username: "ayouby", avatar: "https://ui-avatars.com/api/?name=A+5" },
    //     { id: 6, username: "ayouby", avatar: "https://ui-avatars.com/api/?name=A+6" },
    //     { id: 7, username: "ayouby", avatar: "https://ui-avatars.com/api/?name=A+7" },
    //     { id: 8, username: "ayouby", avatar: "https://ui-avatars.com/api/?name=A+8" },
    //     { id: 9, username: "ayouby", avatar: "https://ui-avatars.com/api/?name=A+9" },
    //     { id: 10, username: "ayouby", avatar: "https://ui-avatars.com/api/?name=A+0" },
    // ];
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6">
            <div className="w-full max-w-6xl flex flex-col items-center gap-12">
                <img className="w-64 md:w-64 h-auto" alt="Logo" src="/images/Logo.png" />
                <div className="ring-1 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 items-center" >
                    {
                        accounts.map(
                            (account) => <AccountCard
                                key={account.id}
                                account={account}
                                onClick={() => navigate(`/accounts/${account.id}/unlock`)}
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