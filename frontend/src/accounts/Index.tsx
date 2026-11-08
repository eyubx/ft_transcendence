
import { Button } from "@/app/components/ui/button";
import { Outlet, useNavigate } from "react-router"
import { useAuthStore } from "./authStore";
import { AxiosError, isAxiosError } from "axios";

const Index = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#F4EDE3]">
      {/* <Button className="right-0 z-10 text-9xl size-28 w-full right" onClick={async () => {
        const user = useAuthStore.getState().user;
        if (!user?.requiresPin) return navigate("/accounts/switch");
        try { await useAuthStore.getState().lock(); }   // subscriber navigates to /unlock
        catch (e) { console.log(e); }
      }}>Test Lock</Button>
      <Button className="right-0 z-10 text-9xl size-28 w-full left" onClick={() => {
        navigate("/accounts/switch")
      }}>Test Switch</Button> */}
      <Outlet />
    </div>
  )
}

export default Index;