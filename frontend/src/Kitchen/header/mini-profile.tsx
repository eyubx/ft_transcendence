import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/app/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import { Button } from "@/app/components/ui/button"
import { useNavigate } from "react-router";
import { useAuthStore } from "@/accounts/authStore";
import { UserRound, LogOut } from "lucide-react";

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
			<DropdownMenuContent>
				<DropdownMenuGroup>
					<DropdownMenuItem onClick={() => navigate("/profile")}> <UserRound /> Profile</DropdownMenuItem>
					<DropdownMenuItem variant="destructive"
						onClick={() => void handleLogout()} > <LogOut />LogOut</DropdownMenuItem>
				</DropdownMenuGroup>

			</DropdownMenuContent>
		</DropdownMenu>
	);
}