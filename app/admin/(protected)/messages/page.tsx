"use client";

import { useState, useEffect, useRef } from "react";
import {
  getConversations,
  getMessagesForUser,
  sendMessageToUser,
} from "@/actions/chat";
import { cn } from "@/lib/utils";
import {
  Loader2,
  Search,
  Send,
  ArrowLeft,
  User as UserIcon,
  MessageCircle,
  ChevronLeft,
} from "lucide-react";
import { Input, Button } from "@/components/ui";
import { toast } from "sonner";

interface Conversation {
  user_id: string;
  name: string;
  email: string;
  image: string | null;
  last_message: string;
  created_at: string;
  is_admin: boolean;
}

interface Message {
  id: string;
  message: string;
  is_admin: boolean;
  created_at: string;
  order_id?: string;
}

export default function AdminMessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);

  // Poll for conversations list
  useEffect(() => {
    async function loadConversations() {
      const data = await getConversations();
      setConversations(data);
      setLoading(false);
    }
    loadConversations();
    const interval = setInterval(loadConversations, 5000);
    return () => clearInterval(interval);
  }, []);

  // Poll for active conversation messages
  useEffect(() => {
    if (!selectedUserId) return;

    async function loadMessages() {
      if (!selectedUserId) return;
      const data = await getMessagesForUser(selectedUserId);
      setMessages(data);
    }
    loadMessages();
    const interval = setInterval(loadMessages, 3000);
    return () => clearInterval(interval);
  }, [selectedUserId]);

  // Auto scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || !selectedUserId) return;

    setSending(true);
    const tempMsg = input;
    setInput(""); // Optimistic clear

    try {
      const res = await sendMessageToUser(selectedUserId, tempMsg);
      if (res.success) {
        // Optimistic add (will be corrected by poll)
        setMessages((prev) => [
          ...prev,
          {
            id: "temp-" + Date.now(),
            message: tempMsg,
            is_admin: true,
            created_at: new Date().toISOString(),
          },
        ]);
      } else {
        toast.error("Failed to send");
        setInput(tempMsg); // Restore on fail
      }
    } catch (e) {
      toast.error("Error sending message");
    } finally {
      setSending(false);
    }
  }

  const filteredConversations = conversations.filter(
    (c) =>
      c.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const selectedUser = conversations.find((c) => c.user_id === selectedUserId);

  if (loading && conversations.length === 0) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="animate-spin text-neutral-300" />
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-120px)] bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
      {/* Sidebar: User List */}
      <div
        className={cn(
          "border-r border-neutral-200 flex-col bg-neutral-50/50 transition-all duration-300",
          selectedUserId ? "hidden md:flex w-80" : "flex w-full md:w-80",
        )}
      >
        <div className="p-4 border-b border-neutral-100 bg-white">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Search clients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-neutral-100 border-none rounded-lg text-sm focus:ring-1 focus:ring-black outline-none transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredConversations.length === 0 ? (
            <div className="p-8 text-center text-neutral-400 text-xs uppercase tracking-widest">
              No conversations found
            </div>
          ) : (
            filteredConversations.map((conv) => (
              <button
                key={conv.user_id}
                onClick={() => setSelectedUserId(conv.user_id)}
                className={cn(
                  "w-full p-4 flex items-center gap-4 hover:bg-white transition-colors text-left border-b border-neutral-100",
                  selectedUserId === conv.user_id
                    ? "bg-white border-l-4 border-l-black shadow-sm"
                    : "border-l-4 border-l-transparent",
                )}
              >
                <div className="w-10 h-10 bg-neutral-200 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-neutral-500 overflow-hidden">
                  {conv.image ? (
                    <img
                      src={conv.image}
                      alt={conv.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserIcon className="w-5 h-5" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-bold text-sm truncate">
                      {conv.name || "Unknown User"}
                    </span>
                    <span className="text-[10px] text-neutral-400">
                      {new Date(conv.created_at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "text-xs truncate",
                      !conv.is_admin
                        ? "font-bold text-black"
                        : "text-neutral-500",
                    )}
                  >
                    {!conv.is_admin && (
                      <span className="w-2 h-2 rounded-full bg-blue-500 inline-block mr-1" />
                    )}
                    {conv.is_admin && "You: "}
                    {conv.last_message}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div
        className={cn(
          "flex-1 flex-col bg-[#efeae2]",
          !selectedUserId ? "hidden md:flex" : "flex w-full",
        )}
      >
        {/* WhatsApp-like wallpaper color */}
        {selectedUserId && selectedUser ? (
          <>
            {/* Header */}
            <div className="h-16 bg-white border-b border-neutral-200 px-4 md:px-6 flex items-center justify-between shadow-sm z-10">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedUserId(null)}
                  className="md:hidden p-1 -ml-2 text-neutral-500"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="w-8 h-8 bg-neutral-100 rounded-full flex items-center justify-center font-bold text-neutral-500">
                  {selectedUser.image ? (
                    <img
                      src={selectedUser.image}
                      alt={selectedUser.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <UserIcon className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <h2 className="font-bold text-sm">{selectedUser.name}</h2>
                  <p className="text-[10px] text-neutral-400 tracking-wider">
                    {selectedUser.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-12 text-neutral-400 text-sm">
                  No messages yet. Say hello!
                </div>
              )}
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex w-full mb-2",
                    msg.is_admin ? "justify-end" : "justify-start",
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[70%] rounded-lg p-3 text-sm shadow-sm relative group",
                      msg.is_admin
                        ? "bg-[#d9fdd3] text-black rounded-tr-none"
                        : "bg-white text-black rounded-tl-none",
                    )}
                  >
                    {msg.order_id && (
                      <div className="text-[9px] font-bold uppercase tracking-wider opacity-40 mb-1">
                        Ref: Order ...{msg.order_id.slice(-4)}
                      </div>
                    )}
                    <p className="leading-relaxed">{msg.message}</p>
                    <span
                      className={cn(
                        "text-[9px] absolute bottom-1 right-2 opacity-40 min-w-[50px] text-right",
                      )}
                    >
                      {new Date(msg.created_at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            <div className="bg-white p-4 border-t border-neutral-200">
              <form onSubmit={handleSend} className="flex gap-2">
                <Input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1"
                />
                <Button
                  type="submit"
                  disabled={!input.trim() || sending}
                  loading={sending}
                  className="w-10 h-10 rounded-full p-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-neutral-400">
            <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mb-4">
              <MessageCircle className="w-8 h-8 opacity-20" />
            </div>
            <p className="text-sm uppercase tracking-widest font-bold opacity-50">
              Select a conversation
            </p>
            <p className="text-xs mt-2 max-w-xs text-center opacity-40">
              Choose a user from the sidebar to view message history and reply.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
