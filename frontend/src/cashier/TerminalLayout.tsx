import { Outlet } from "react-router";

export default function TerminalLayout() {
  return (
    <div className="flex flex-col w-screen h-screen bg-[#F4EDE3] overflow-hidden">
      
      {/* TOP ROW */}
      <div className="flex flex-row w-full">
        {/* Added shrink-0 */}
        <div className="hidden md:block shrink-0 bg-amber-500 xl:w-[5vw] lg:w-[7vw] md:w-[8vw] xl:h-[6vh] lg:h-[5vh] md:h-[5vh]">
          logo
        </div>
        {/* Changed w-full to flex-1 */}
        <header className="bg-amber-800 flex-1">
          Header
        </header>
      </div>

      {/* BOTTOM ROW */}
      <div className="flex flex-row w-full flex-1">
        {/* Added shrink-0 and h-full */}
        <nav className="hidden md:block shrink-0 bg-amber-200 xl:w-[5vw] lg:w-[7vw] md:w-[8vw] h-full">
          Navigation
        </nav>
        <main className="flex-1">
          <Outlet />
        </main>
      </div>

    </div>
  );
}