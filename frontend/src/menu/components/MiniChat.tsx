import { useState, useRef, useEffect } from "react";
import { MdSend } from "react-icons/md";


function MiniChat() {
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState("");

  const [data, setData] = useState([]);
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


  return (
    <>
      {open &&
        <div className="fixed bg-orange-100 bottom-0  rounded-2xl flex  flex-col right-0 m-6  w-110 h-1/2 bg-cover bg-center">
          <div className="rounded-t-2xl font-mono text-xl text-white  bg-orange-600 flex justify-between p-3">
            <h1>chat</h1>
            <button onClick={() => setOpen(false)} >x</button>
          </div>
          <div className="flex  gap-3 flex-col flex-1  p-3 overflow-y-scroll">
            {
              data.map((chat) => (
                <div className={chat.role === "user" ? "rounded-lg w-3/4 bg-amber-600 text-white self-end" : "rounded-lg w-4/5  bg-gray-500 text-white "}>
                  <div className="p-2 rounded-sm">
                    <p className=" ">{chat.content}</p>
                    <p className="text-end pt-1 text-sm ">{chat.time}</p>
                    <div ref={bottomRef}></div>
                  </div>
                </div>
              ))
            }

          </div>
          <div className="flex   rounded-b-2xl justify-between gap-3  items-center m-2 bottom-0  ">
            <input type="text" value={val} onChange={(event) => (setVal(event.target.value))} onKeyDown={(e) => e.key === 'Enter' ? addmessage() : null} className="p-2 w-full  outline-2 outline-orange-600 rounded-2xl  " placeholder="chat with ai" />
            <MdSend className="w-10   p-1 text-white h-10 bg-orange-600 rounded-full " onClick={addmessage} />
          </div>
        </div>
      }
      {!open &&
        <div onClick={() => setOpen(true)} className="fixed  flex flex-col items-center justify-center bottom-0 w-20 h-20 rounded-full p-4  bg-orange-600 right-0 m-6">
          <img src="/robo.png" className="w-10  h-10" alt="robo" />
          <h1 className="font-normal text-sm ">Ask Ai</h1>
        </div>
      }
    </>
  );
}


export default MiniChat;