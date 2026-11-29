import { MessageCircleQuestionMarkIcon } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { MdSend } from "react-icons/md";
import useChat from "../Hooks/useChat";
import { useOrderStatus } from "../store/useOrderStatus";

const WELCOME = "Hi! Ask me about our menu — e.g. **something spicy** or **opening hours**.";

// Answers use **bold** for product titles and categories; render just that, no markdown library.
function Formatted({ text }: { text: string }) {
  return <>{text.split("**").map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>)}</>;
}

function MiniChat() {
  const sessionId = useOrderStatus((state) => state.sessionId);
  if (!sessionId) return null;
  // Keyed by session so a new table session starts with a fresh conversation.
  return <ChatWidget key={sessionId} sessionId={sessionId} />;
}

function ChatWidget({ sessionId }: { sessionId: string }) {
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState("");
  const { messages, ready, sending, send } = useChat(sessionId);
  const disabled = !ready || sending;

  const addmessage = () => {
    if (disabled || val.trim() === "")
      return;
    void send(val);
    setVal("");
  };
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "instant"
    });
  }, [messages, open]);

  return (
    <>
      {open &&
        <div className=" fixed bottom-4 right-4 z-40 flex h-[min(520px,calc(100dvh-6rem))] w-[calc(100vw-2rem)] max-w-sm flex-col rounded-2xl bg-[#fffaf4] shadow-[0_18px_45px_rgba(36,27,22,0.2)] sm:bottom-6 sm:right-6">
          <div className="flex  justify-between rounded-t-2xl bg-[#000000] p-4 text-lg font-semibold text-white">
            <h1>chat</h1>
            <button onClick={() => setOpen(false)} >x</button>
          </div>
          <div  className="flex  gap-3 flex-col flex-1  p-3 overflow-scroll">
            {ready && messages.length === 0 &&
              <div className="rounded-lg w-4/5 bg-[#9d9b9a] text-white">
                <p className="p-2 whitespace-pre-wrap wrap-anywhere"><Formatted text={WELCOME} /></p>
              </div>
            }
            {
              messages.map((chat) => (
                <div key={chat.id} className={chat.role === "user" ? "rounded-lg w-3/4 bg-[#f67a14] text-white self-end" : "rounded-lg w-4/5  bg-[#9d9b9a] text-white "}>
                  <div className="p-2 rounded-sm">
                    {chat.pending
                      ? <p className="italic opacity-80">typing…</p>
                      : <p className="whitespace-pre-wrap wrap-anywhere"><Formatted text={chat.content} /></p>}
                  </div>
                </div>
              ))
            }
            <div ref={bottomRef}></div>
          </div>
          <div className="m-3 flex items-center justify-between gap-2 rounded-xl border border-[#eadfd4] bg-white p-1.5">
            <input type="text" value={val} maxLength={1000} disabled={disabled} onChange={(event) => (setVal(event.target.value))} onKeyDown={(e) => e.key === 'Enter' ? addmessage() : null} className="min-w-0 flex-1 rounded-lg px-2 py-2 outline-none disabled:opacity-60" placeholder="Ask about the menu" />
            <MdSend aria-disabled={disabled} className={`size-9 shrink-0 rounded-lg bg-[#e85d2a] p-2 text-white ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`} onClick={addmessage} />
          </div>
        </div>
      }
      {!open &&
        <div onClick={() => setOpen(true)} className="fixed bottom-4 right-4 z-40 flex size-16 cursor-pointer flex-col items-center justify-center rounded-2xl bg-[#e85d2a] p-2 text-white shadow-lg transition hover:bg-[#c94e20] sm:bottom-6 sm:right-6">
          <MessageCircleQuestionMarkIcon/>
          <h1 className="font-normal text-sm ">Ask Ai</h1>
        </div>
      }
    </>
  );
}


export default MiniChat;
