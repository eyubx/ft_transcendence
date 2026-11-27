import DigitalClock from "./digital-clock";
import OrdexKitchenLogo from "./ordex-kitchen-logo";
import { Separator } from "@/app/components/ui/separator";
import { LockScreen } from "./lock-screen";
import { MiniProfile } from "./mini-profile";

export function Header(){
    return (
        <header className="px-3 py-1 md:px-5 md:py-2 lg:px-9 lg:py-3 flex justify-between items-center  ">
				<OrdexKitchenLogo />

				<div className="flex items-center gap-3 sm:gap-3.5 lg:gap-5 xl:gap-7">
					<div className="hidden sm:flex flex-col items-end">
						<DigitalClock className="text-2xl font-mono font-bold tabular-nums" />
						<p className="text-xs text-muted-foreground">
							CURRENT TIME
						</p>
					</div>

					<Separator orientation="vertical" className="hidden sm:block" />

					<LockScreen />

					<Separator orientation="vertical" />

					<MiniProfile />
				</div>
			</header>
    );
}