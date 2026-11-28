import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuLabel } from "@/app/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import { Button } from "@/app/components/ui/button"
import { Link, useNavigate } from "react-router";
import { useAuthStore } from "@/accounts/authStore";
import { UserRound, LogOut, ShieldCheck, FileText } from "lucide-react";

export function MiniProfile() {
	const navigate = useNavigate();
	const logout = useAuthStore((state) => state.logout);
	const user = useAuthStore((state) => state.user);

	const handleLogout = async () => {
		try {
			await logout();
		} catch {
			// The store clears the session even when the request fails.
		}
		navigate("/accounts/switch", { replace: true });
	};
	return (
		<DropdownMenu>
			<DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="rounded-full cursor-pointer">
				<Avatar className="size-10 sm:size-12">
					<AvatarImage src={user?.avatar} alt="Chef Profile Picture" />
					<AvatarFallback>{user?.firstName.charAt(0).toUpperCase()}{user?.lastName.charAt(0).toUpperCase()}</AvatarFallback>
				</Avatar>
			</Button>} />
			<DropdownMenuContent className={"min-w-50 mt-2 p-2"}>
				<DropdownMenuGroup>
					<DropdownMenuLabel>My Account</DropdownMenuLabel>
					<DropdownMenuItem onClick={() => navigate("/profile")}> <UserRound /> Profile</DropdownMenuItem>
					<DropdownMenuItem variant="destructive"
						onClick={() => void handleLogout()} > <LogOut />LogOut</DropdownMenuItem>
				</DropdownMenuGroup>
				<DropdownMenuSeparator />
				<DropdownMenuGroup>
					<DropdownMenuLabel>About</DropdownMenuLabel>
					<DropdownMenuItem className="text-nowrap"> <Link to={"/privacy-and-policy"} target="_blank" className="flex gap-2"><ShieldCheck /> Privacy And Policy</Link></DropdownMenuItem>
					<DropdownMenuItem className="text-nowrap"> <Link to={"/terms-of-service"} target="_blank" className="flex gap-2"><FileText />Terms Of Service</Link></DropdownMenuItem>
				</DropdownMenuGroup>

			</DropdownMenuContent>
		</DropdownMenu>
	);
}
