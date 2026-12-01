
import { Toaster } from "@/app/components/ui/toast";
import { Outlet } from "react-router"
import LegalFooter from "@/app/components/LegalFooter";

const Index = () => {
  return (
    <div className="min-h-dvh flex flex-col bg-[#F4EDE3]">
      <Toaster />
      <Outlet />
      <LegalFooter />
    </div>
  )
}

export default Index;