import { useState } from "react";
import { Input } from "./input";
import { cn } from "@/app/lib/utils";
import { Button } from "./button";
import { Eye, EyeOffIcon } from "lucide-react";

export default function PasswordInput ({ className ,...props}: React.ComponentProps<"input">) {
    const [show, setShow] = useState(false);

    return (
        <div className="relative">
            <Input {...props} className={cn("pr-10", className)} 
                type={!show ? "password" : "text"} 
            />
            <Button 
                tabIndex={-1} type="button" size="icon" variant="ghost"
                aria-pressed={show} aria-label={show ? "Hide password" : "Show password"}
                className="absolute right-2 inset-y-0 my-auto" onClick={() => setShow(prev => !prev)}>
                    {show ? <EyeOffIcon /> : <Eye />}
                </Button>
        </div>
    )
}