import DigitalClock from "./digital-clock";
import OrdexKitchenLogo from "./ordex-kitchen-logo";
import { Separator } from "@/app/components/ui/separator";
import { LockScreen } from "./lock-screen";
import { MiniProfile } from "./mini-profile";

export function Header(){
    return (
        <header className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-2.5 flex justify-between items-center  ">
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