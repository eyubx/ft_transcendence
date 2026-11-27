import { RefreshCw } from "lucide-react";
import { useNavigate } from "react-router";

export default function ErrorRouter({status = 404, message = "Oops! We're doing some quick"}) {
  const navigate = useNavigate();
  const handleRefresh = () => {
    navigate("/accounts/login")
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#D7DCD5] px-4 py-10 text-[#2D2D2D]">
      <div className="flex w-full max-w-155 flex-col items-center justify-center">
        <div className="mb-8 flex w-full max-w-140 items-center justify-center rounded-base bg-[#000000] p-4 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">

          <img src="/images/images-Cashier/gif.gif" alt="Maintenance illustration" className="h-auto w-full max-w-140" />
        </div>

        <h1 className="max-w-155 text-center font-geist text-[2.7rem] font-bold leading-[1.1] tracking-[-0.04em] text-[#291F1A]">
          {status} - {message}
          <span className="block">maintenance to improve things</span>
        </h1>

        <p className="mt-5 max-w-125 text-center text-[1.06rem] font-medium leading-relaxed text-[#4F4B49]">
          The server is currently running in offline mode,
          <span className="block">so this page is temporarily unavailable.</span>
        </p>

        <button
          type="button"
          onClick={handleRefresh}
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-base bg-[#f54e1e] active:bg-[#c43e18] px-8 py-3 text-base font-semibold text-white  transition    "
        >
          <RefreshCw className="h-5 w-5" />
          Go to Login
        </button>
      </div>
    </div>
  );
}
