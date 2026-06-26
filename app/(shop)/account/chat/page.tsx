"use client";

import { useEffect, useState, useRef } from "react";
import { getUserChat, sendUserMessage } from "@/actions/chat";
import { Send, MessageCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Input, Button } from "@/components/ui";

export default function UserChatPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState("");
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 3000); // Poll every 3s
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  async function loadMessages() {
    const data = await getUserChat();
    setMessages(data);
    setLoading(false);
  }

  function scrollToBottom() {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!newMessage.trim() || sending) return;

    setSending(true);
    const message = newMessage.trim();
    setNewMessage("");

    // Optimistic update
    const tempMessage = {
      id: Date.now(),
      message,
      is_admin: false,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempMessage]);

    const res = await sendUserMessage(message);
    if (res.success) {
      await loadMessages(); // Refresh to get actual message
    } else {
      toast.error("Failed to send message");
      // Remove temp message on failure
      setMessages((prev) => prev.filter((m) => m.id !== tempMessage.id));
    }

    setSending(false);
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[600px]">
        <Loader2 className="w-6 h-6 animate-spin text-neutral-300" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-28">
      <div className="mb-8">
        <h1 className="text-2xl font-bold uppercase tracking-tight mb-2">
          Chat with Us
        </h1>
        <p className="text-sm text-neutral-500">
          Have a question? Our team is here to help.
        </p>
      </div>

      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
        {/* Messages Area */}
        <div className="h-[500px] overflow-y-auto bg-[#efeae2] p-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <MessageCircle className="w-12 h-12 text-neutral-300 mb-4" />
              <p className="text-neutral-400 text-sm">
                No messages yet. Start a conversation!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={msg.id || idx}
                  className={cn(
                    "flex",
                    msg.is_admin ? "justify-start" : "justify-end"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[70%] px-4 py-2.5 rounded-lg",
                      msg.is_admin
                        ? "bg-white text-black border border-neutral-100"
                        : "bg-black text-white"
                    )}
                  >
                    <p className="text-sm leading-relaxed wrap-break-word">
                      {msg.message}
                    </p>
                    <p
                      className={cn(
                        "text-[10px] mt-1.5",
                        msg.is_admin ? "text-neutral-400" : "text-white/60"
                      )}
                    >
                      {new Date(msg.created_at).toLocaleTimeString(undefined, {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <form
          onSubmit={handleSend}
          className="bg-white border-t border-neutral-200 p-4 flex gap-3"
        >
          <Input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1"
            disabled={sending}
          />
          <Button
            type="submit"
            disabled={!newMessage.trim() || sending}
            loading={sending}
            className="px-6"
          >
            <Send className="w-4 h-4" />
            Send
          </Button>
        </form>
      </div>
    </div>
  );
}
