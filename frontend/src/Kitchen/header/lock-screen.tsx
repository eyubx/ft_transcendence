import { useState } from "react";
import { Button } from "@/app/components/ui/button"
import { LockKeyhole } from "lucide-react";
import { useAuthStore } from "@/accounts/authStore";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/app/components/ui/tooltip"
import { toast } from "@/app/components/ui/toast";

export function LockScreen() {
	const user = useAuthStore((state) => state.user);
	const lock = useAuthStore((state) => state.lock);
	const [isLocked, setIsLocked] = useState(false);

	const handleLock = async () => {
		if (!user?.requiresPin || isLocked) return;

		setIsLocked(true);

		try {
			await lock();
		} catch {
			toast.add({
				title: "Couldn't lock your account",
				description: "Please try again.",
				type: "error",
			});
		} finally {
			setIsLocked(false);
		}
	};

	return (
		<Tooltip>
			<TooltipTrigger delay={500}
				render={<span className="inline-block w-fit">
					<Button variant="outline" disabled={!user?.requiresPin} className="cursor-pointer" onClick={() => handleLock()}>
						<LockKeyhole />
						{(!user?.requiresPin) ? "disabled" : "Lock screen"}
					</Button>
				</span>} />
			<TooltipContent>
				<p>{(!user?.requiresPin) ? "Set up a PIN in Profile Settings to enable screen lock" : "Lock Screen"}</p>
			</TooltipContent>
		</Tooltip>
	);
}
