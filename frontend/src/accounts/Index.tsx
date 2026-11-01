
import { Button } from "@/app/components/ui/button";
import { Outlet, useNavigate } from "react-router"
import { useAuthStore } from "./authStore";
import { AxiosError, isAxiosError } from "axios";

const Index = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#F4EDE3]">
      <Button className="right-0 z-10 text-9xl size-28 w-full absolute" onClick={() => { 
        try {
          if (!useAuthStore.getState().user?.requiresPin) navigate("/accounts/switch")
          console.log("current zustand store", useAuthStore.getState());
        useAuthStore.getState().lock();
        } catch (e) {
          if (isAxiosError(e)){
            console.log("axios Error", (e as AxiosError).response?.data)
          } else 
          {
            console.log("not axios Error", e)

          }
        }
       } }>Lock</Button>
      <Outlet />
    </div>
  )
}

export default Index;