import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { MessageCircle, Send, X } from "lucide-react";
import { baseUrl, authHeaders } from "../../api";

const CourseAssistant = ({ courseId }) => {
  const [open, setOpen] = useState(false);
  const [models, setModels] = useState([]);
  const [modelId, setModelId] = useState(""); // "" = Auto (priority fallback)
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi! Ask me anything about this course." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef(null);


useEffect(() => {
  if (open) {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }
}, [messages.length, open]);


  // Load the model list once, when the chat first opens
  useEffect(() => {
    if (!open || models.length) return;
    fetch(`${baseUrl}/api/ai/models`, { headers: authHeaders() })
      .then((r) => r.json())
      .then((j) => setModels(j.data || []))
      .catch(() => {});
  }, [open, models.length]);

  const send = async (e) => {
  e.preventDefault();
  const question = input.trim();
  if (!question || busy) return;

  setMessages((m) => [...m, { role: "user", text: question }, { role: "assistant", text: "", sources: [] }]);
  setInput("");
  setBusy(true);

  // Updates the last (assistant) message
  const update = (fn) =>
    setMessages((m) => {
      const copy = [...m];
      copy[copy.length - 1] = fn(copy[copy.length - 1]);
      return copy;
    });

  try {
    const res = await fetch(`${baseUrl}/api/ai/courses/${courseId}/ask/stream`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ question, ...(modelId && { model: modelId }) }),
    });
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      throw new Error(j.message || "Assistant unavailable");
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const events = buffer.split("\n\n");
      buffer = events.pop();

      for (const raw of events) {
        const event = raw.match(/^event: (.*)$/m)?.[1];
        const data = JSON.parse(raw.match(/^data: (.*)$/m)?.[1] || "{}");

        if (event === "sources") update((m) => ({ ...m, sources: data }));
        if (event === "token") update((m) => ({ ...m, text: m.text + data.t }));
        if (event === "meta") update((m) => ({ ...m, meta: data }));
        if (event === "error") throw new Error(data.message);
      }
    }
  } catch (err) {
    toast.error(err.message);
    update((m) => ({ ...m, text: "Sorry, I couldn't answer that.", error: true }));
  } finally {
    setBusy(false);
  }
};


return (
  <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">

    {open && (
      <div className="mb-4 w-[420px] max-w-[calc(100vw-2rem)] 
        h-[min(680px,calc(85dvh-7rem))]
        flex flex-col bg-[#0B1220] border border-gray-800 
        rounded-2xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4
          border-b border-gray-800 bg-[#111827] shrink-0">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/10
              flex items-center justify-center">
              <MessageCircle className="text-green-400" size={21} />
            </div>

            <div>
              <h3 className="font-semibold text-sm text-white">
                Course Assistant
              </h3>
             
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={modelId}
              onChange={(e) => setModelId(e.target.value)}
              className="max-w-[125px] text-xs bg-gray-900
                border border-gray-700 rounded-lg px-2 py-2
                text-gray-300 outline-none"
            >
              <option value="">Auto</option>
              {models.map((m) => (
                <option key={m.id} value={m.id} disabled={!m.available}>
                  {m.model}{!m.available ? " (unavailable)" : ""}
                </option>
              ))}
            </select>

            <button
              onClick={() => setOpen(false)}
              className="p-2 rounded-lg text-gray-400
                hover:text-white hover:bg-gray-800"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 min-h-0 overflow-y-auto
          px-4 py-5 space-y-5 text-sm
          [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex gap-2.5 ${
                m.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {m.role === "assistant" && (
                <div className="w-8 h-8 shrink-0 rounded-lg
                  bg-green-500/10 flex items-center justify-center">
                  <MessageCircle size={16} className="text-green-400" />
                </div>
              )}

              <div
                className={`max-w-[82%] px-4 py-3 rounded-2xl
                  leading-7 whitespace-pre-wrap break-words ${
                  m.role === "user"
                    ? "bg-green-600 text-white rounded-br-sm"
                    : m.error
                    ? "bg-red-950/50 border border-red-900 text-red-300 rounded-bl-sm"
                    : "bg-[#182233] border border-gray-800 text-gray-200 rounded-bl-sm"
                }`}
              >
                {m.text || (
                  <span className="text-gray-500 italic">
                    Thinking...
                  </span>
                )}

                {/* {m.sources?.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-700 space-y-2">
                    <p className="text-xs text-gray-400 font-semibold">
                      Course references
                    </p>
                    {m.sources.map((s) => (
                      <p key={s.n} className="text-xs text-gray-400">
                        <span className="text-green-400">[{s.n}]</span>{" "}
                        {s.lessonTitle}
                        {s.section ? ` › ${s.section}` : ""}
                      </p>
                    ))}
                  </div>
                )} */}
              </div>

              {m.role === "user" && (
                <div className="w-8 h-8 shrink-0 rounded-lg
                  bg-green-600/20 flex items-center justify-center">
                  <span className="text-green-400 text-xs font-bold">
                    You
                  </span>
                </div>
              )}
            </div>
          ))}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-800 bg-[#111827] shrink-0">
          <form onSubmit={send}
            className="flex items-center gap-2 bg-[#0B1220]
              border border-gray-700 rounded-xl p-2
              focus-within:border-green-500/70 transition">

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder="Ask anything about this course..."
              className="flex-1 min-w-0 bg-transparent px-2 py-2
                text-sm text-white placeholder:text-gray-500
                outline-none"
            />

            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="w-10 h-10 shrink-0 rounded-lg
                bg-green-500 hover:bg-green-600
                flex items-center justify-center
                text-white disabled:opacity-40
                disabled:cursor-not-allowed transition"
            >
              <Send size={17} />
            </button>
          </form>

          <p className="text-center text-[10px] text-gray-500 mt-2">
            AI can make mistakes. Verify important course information.
          </p>
        </div>
      </div>
    )}

    {/* Floating button */}
    <button
      onClick={() => setOpen((o) => !o)}
      aria-label={open ? "Close course assistant" : "Open course assistant"}
      className="w-14 h-14 rounded-full bg-green-500
        hover:bg-green-600 text-white shadow-xl
        flex items-center justify-center
        hover:scale-105 transition-transform"
    >
      {open ? <X size={23} /> : <MessageCircle size={23} />}
    </button>
  </div>
);

};

export default CourseAssistant;