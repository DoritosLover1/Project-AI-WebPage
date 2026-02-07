import { useState, useRef, useEffect } from "react";

type Message = {
  role: "user" | "ai";
  text: string;
};

export default function ChatUI() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text: input }]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "AI cevabı buraya gelecek" },
      ]);
    }, 500);
  };

  return (
    <div className="relative h-[75dvh] w-full overflow-hidden flex flex-col">
      <div className="relative z-10 h-full grid grid-rows-[auto_1fr_auto]">

        <div className="overflow-y-auto px-2 sm:px-3 py-4 flex justify-center">
          <div className="w-full overflow-y-hidden h-[60dvh] max-w-full sm:max-w-2xl special_information_card special_hover_nav rounded-lg p-4 sm:p-6">

            <div
              ref={messagesContainerRef}
              className="w-full overflow-y-scroll h-[55dvh] max-w-full sm:max-w-2xl special_information_card special_hover_nav rounded-lg p-4 sm:p-6 space-y-3"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-2 rounded-lg max-w-[80%] sm:max-w-xs break-words ${
                    msg.role === "user"
                      ? "bg-blue-500 text-white ml-auto"
                      : "bg-gray-300 text-black mr-auto"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

          </div>
        </div>

        <div className="px-2 md:px-12 sm:px-12 pb-4 select-none">
          <div className="mx-auto lg:px-12 md:px-12 w-full max-w-full sm:max-w-3xl flex gap-2">
            <input
              className="flex-1 rounded-lg p-2 sm:p-3 text-base sm:text-lg special_hover_nav special_information_card special_text_main_hover"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Prompt yaz..."
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              className="px-4 sm:px-12 rounded-lg special_hover_card_button special_information_card special_hover_nav special_text_main_hover"
              onClick={handleSend}
            >
              Gönder
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
