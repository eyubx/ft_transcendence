import { useState, useRef, useEffect } from "react";
import { MdSend } from "react-icons/md";

type chat = {
  role: string,
  content: string,
  time:string
}
function MiniChat() {
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState("");

  const [data, setData] = useState<chat[]>([]);
  useEffect(() => { fetch("/chat.json").then((res) => res.json()).then((json) => setData(json)); }, []);
  const addmessage = () => {
    if (val === "")
      return;
    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: val,
    };

    setData((prev) => [...prev, userMessage]);
    setVal("");
  };
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [data]);
  const messageref = useRef(null);

  return (
    <>
      {open &&
        <div className=" fixed bottom-4 right-4 z-40 flex h-[min(520px,calc(100dvh-6rem))] w-[calc(100vw-2rem)] max-w-sm flex-col rounded-2xl border border-[#eadfd4] bg-[#fffaf4] shadow-[0_18px_45px_rgba(36,27,22,0.2)] sm:bottom-6 sm:right-6">
          <div className="flex  justify-between rounded-t-2xl bg-[#e06421] p-4 text-lg font-semibold text-white">
            <h1>chat</h1>
            <button onClick={() => setOpen(false)} >x</button>
          </div>
          <div  className="flex  gap-3 flex-col flex-1  p-3 overflow-y-scroll">
            {
              data.map((chat) => (
                <div ref={mes} className={chat.role === "user" ? "rounded-lg w-3/4 bg-[#f5770f] text-white self-end" : "rounded-lg w-4/5  bg-gray-500 text-white "}>
                  <div className="p-2 rounded-sm">
                    <p className=" ">{chat.content}</p>
                    <p className="text-end pt-1 text-sm ">{chat.time}</p>
                  </div>
                    <div ref={messageref}></div>
                </div>
              ))
            }
          </div>
          <div className="m-3 flex items-center justify-between gap-2 rounded-xl border border-[#eadfd4] bg-white p-1.5">
            <input type="text" value={val} onChange={(event) => (setVal(event.target.value))} onKeyDown={(e) => e.key === 'Enter' ? addmessage() : null} className="min-w-0 flex-1 rounded-lg px-2 py-2 outline-none" placeholder="Ask about the menu" />
            <MdSend className="size-9 shrink-0 cursor-pointer rounded-lg bg-[#e85d2a] p-2 text-white" onClick={addmessage} />
          </div>
        </div>
      }
      {!open &&
        <div onClick={() => setOpen(true)} className="fixed bottom-4 right-4 z-40 flex size-16 cursor-pointer flex-col items-center justify-center rounded-2xl bg-[#e85d2a] p-2 text-white shadow-lg transition hover:bg-[#c94e20] sm:bottom-6 sm:right-6">
          <img src="/robo.png" className="w-10  h-10" alt="robo" />
          <h1 className="font-normal text-sm ">Ask Ai</h1>
        </div>
      }
    </>
  );
}


export default MiniChat;
