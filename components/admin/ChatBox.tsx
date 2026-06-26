"use client";

import { useState, useEffect, useRef } from "react";
import { getMessages, sendMessage } from "@/actions/chat";
import { Send, User, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface ChatBoxProps {
  orderId: string;
  isAdmin: boolean;
}

export default function ChatBox({ orderId, isAdmin }: ChatBoxProps) {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  async function fetchMessages() {
    const msgs = await getMessages(orderId);
    setMessages(msgs);
    setLoading(false);
  }

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000); // Poll every 5s
    return () => clearInterval(interval);
  }, [orderId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    // Optimistic update
    const tempMsg = {
      id: "temp-" + Date.now(),
      message: newMessage,
      is_admin: isAdmin,
      created_at: new Date().toISOString(),
    };
    setMessages([...messages, tempMsg]);
    setNewMessage("");

    const res = await sendMessage(orderId, newMessage);
    if (!res.success) {
      toast.error("Failed to send message");
      fetchMessages(); // Revert/Refresh
    } else {
      fetchMessages();
    }
  };

  return (
    <div className="bg-white border border-neutral-200 rounded-xl flex flex-col h-[600px] shadow-sm">
      <div className="p-4 border-b border-neutral-100 bg-neutral-50 flex items-center justify-between rounded-t-xl">
        <h3 className="font-bold uppercase text-xs tracking-wider text-neutral-500">
          {isAdmin ? "Chat with Customer" : "Chat with Atelier"}
        </h3>
        <div
          className={`w-2 h-2 rounded-full ${
            loading ? "bg-yellow-400" : "bg-green-500"
          }`}
        />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-50/30">
        {messages.length === 0 && !loading && (
          <div className="text-center text-xs text-neutral-400 mt-10">
            No messages yet. Start the conversation.
          </div>
        )}
        {messages.map((msg) => {
          const isMe = msg.is_admin === isAdmin;
          return (
            <div
              key={msg.id}
              className={cn(
                "flex gap-3 max-w-[80%]",
                isMe ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                  isMe
                    ? "bg-black text-white border-black"
                    : "bg-white text-neutral-400 border-neutral-200"
                )}
              >
                {msg.is_admin ? (
                  <ShieldCheck className="w-4 h-4" />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>
              <div>
                <div
                  className={cn(
                    "p-3 rounded-2xl text-sm shadow-sm",
                    isMe
                      ? "bg-black text-white rounded-tr-none"
                      : "bg-white border border-neutral-200 rounded-tl-none"
                  )}
                >
                  {msg.message}
                </div>
                <p
                  className={cn(
                    "text-[9px] text-neutral-400 mt-1",
                    isMe ? "text-right" : "text-left"
                  )}
                >
                  {new Date(msg.created_at).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSend} className="p-3 border-t border-neutral-100">
        <div className="relative">
          <input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="w-full pl-4 pr-12 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:border-black outline-none transition-colors"
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-black text-white rounded-md hover:bg-neutral-800 disabled:opacity-50 transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
