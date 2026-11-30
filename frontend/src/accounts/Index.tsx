
import { Toaster } from "@/app/components/ui/toast";
import { Outlet } from "react-router"

const Index = () => {
  return (
    <div className="min-h-screen bg-[#F4EDE3]">
      <Toaster />
      <Outlet />
    </div>
  )
}

export default Index;