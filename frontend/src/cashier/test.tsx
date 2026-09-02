import { Outlet } from "react-router";

export default function TerminalLayout() {
  return (
    <>
      {/* 
        Main Container: 
        We use flex-col (column) so the top row, nav, and main content stack vertically.
      */}
      <div className="flex flex-col bg-[#F4EDE3] w-screen h-screen">
        
        {/* 
          Top Row (Logo + Header): 
          This is a flex row. The logo has fixed widths, and the header uses flex-1 to fill the rest.
        */}
        <div className="flex flex-row w-full">
          {/* Logo */}
          <div className="hidden md:flex bg-amber-500 xl:w-[5vw] lg:w-[7vw] md:w-[8vw] xl:h-[6vh] lg:h-[5vh] md:h-[5vh] items-center justify-center"> 
            logo 
          </div>
          
          {/* 
            Header: 
            flex-1 tells it to take all remaining width on this line. 
          */}
          <header className="bg-amber-800 flex-1 flex items-center px-4">
            Header
          </header>
        </div>

        {/* Navigation */}
        <nav className="bg-amber-200 p-2">Navigation</nav>

        {/* 
          Main Content:
          flex-1 here makes the main area grow to fill the rest of the screen height.
        */}
        <main className="flex-1 p-4">
          <Outlet />
        </main>
      </div>
    </>
  );
}