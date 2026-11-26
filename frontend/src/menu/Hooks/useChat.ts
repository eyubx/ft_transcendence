import { useCallback, useEffect, useRef, useState } from "react";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import { useAuthStore } from "@/accounts/authStore";
import { api } from "@/app/lib/http";
import type { chat } from "../types/types";

type HistoryResponse = {
    messages: { id: number; role: "user" | "assistant"; content: string }[];
};

class ChatError extends Error {
    readonly code: string;
    readonly status: number;

    constructor(code: string, status: number) {
        super(code);
        this.code = code;
        this.status = status;
    }
}

const UNAVAILABLE = "The assistant is unavailable right now. Please try again.";
const ERROR_MESSAGES: Record<string, string> = {
    CHAT_RATE_LIMITED: "Too many questions — please wait a minute.",
    TABLE_SESSION_NOT_OPEN: "This table session is closed.",
};

type StreamHandlers = {
    onDelta: (text: string) => void;
    onUnavailable: (message: string) => void;
};

// The backend answers with SSE events: "delta" (text chunk), then "done" or "chatbot-unavailable".
async function streamAnswer(query: string, sessionId: string, token: string | null,
    signal: AbortSignal, { onDelta, onUnavailable }: StreamHandlers) {
    let finished = false;
    await fetchEventSource(api.getUri({ url: "ai/chat" }), {
        method: "POST",
        headers: {
            Accept: "text/event-stream",
            "Content-Type": "application/json",
            "X-Table-Session-Id": sessionId,
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ query }),
        signal,
        // Otherwise the library reconnects when the tab becomes visible, re-sending the question.
        openWhenHidden: true,
        async onopen(response) {
            const contentType = response.headers.get("content-type") ?? "";
            if (response.ok && contentType.startsWith("text/event-stream")) return;
            const body = await response.json().catch(() => null);
            throw new ChatError(body?.error ?? "UNKNOWN", response.status);
        },
        onmessage(event) {
            if (event.event === "delta") {
                onDelta(JSON.parse(event.data).text);
            } else if (event.event === "chatbot-unavailable") {
                finished = true;
                onUnavailable(JSON.parse(event.data).message ?? UNAVAILABLE);
            } else if (event.event === "done") {
                finished = true;
            }
        },
        onclose() {
            if (!finished) throw new ChatError("STREAM_CLOSED", 0);
        },
        onerror(error) {
            // Never retry: a retry would ask the same question again.
            throw error;
        },
    });
}

export default function useChat(sessionId: string) {
    const [messages, setMessages] = useState<chat[]>([]);
    const [ready, setReady] = useState(false);
    const [sending, setSending] = useState(false);
    const busy = useRef(false);
    const controller = useRef<AbortController | null>(null);

    useEffect(() => {
        let active = true;
        api.get<HistoryResponse>("/ai/chat/history", { headers: { "X-Table-Session-Id": sessionId } })
            .then(({ data }) => {
                if (active) setMessages(data.messages.map(({ id, role, content }) => ({ id, role, content })));
            })
            .catch((error) => console.error("Chat history failed:", error))
            .finally(() => {
                if (active) setReady(true);
            });
        return () => {
            active = false;
            controller.current?.abort();
        };
    }, [sessionId]);

    const send = useCallback(async (text: string) => {
        const query = text.trim();
        if (!query || busy.current) return;
        busy.current = true;
        setSending(true);

        const answerId = crypto.randomUUID();
        setMessages((prev) => [...prev,
            { id: crypto.randomUUID(), role: "user", content: query },
            { id: answerId, role: "assistant", content: "", pending: true }]);
        const updateAnswer = (change: (message: chat) => chat) =>
            setMessages((prev) => prev.map((message) => message.id === answerId ? change(message) : message));
        const handlers: StreamHandlers = {
            onDelta: (chunk) => updateAnswer((m) => ({ ...m, content: m.content + chunk, pending: false })),
            onUnavailable: (message) => updateAnswer((m) => ({ ...m, content: message, pending: false })),
        };

        const ctrl = new AbortController();
        controller.current = ctrl;
        try {
            try {
                await streamAnswer(query, sessionId, useAuthStore.getState().accessToken, ctrl.signal, handlers);
            } catch (error) {
                if (!(error instanceof ChatError && error.status === 401 && error.code === "TOKEN_EXPIRED")) throw error;
                // fetch-event-source bypasses the axios refresh interceptor, so refresh once by hand.
                const token = await useAuthStore.getState().restoreSession();
                await streamAnswer(query, sessionId, token, ctrl.signal, handlers);
            }
        } catch (error) {
            if (!ctrl.signal.aborted) {
                const message = error instanceof ChatError ? ERROR_MESSAGES[error.code] ?? UNAVAILABLE : UNAVAILABLE;
                updateAnswer((m) => ({ ...m, content: message, pending: false }));
            }
        } finally {
            busy.current = false;
            setSending(false);
        }
    }, [sessionId]);

    return { messages, ready, sending, send };
}
