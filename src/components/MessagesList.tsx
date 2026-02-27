"use client";

import { useEffect, useState } from "react";
import { getSupabase, type MessageRow } from "@/lib/supabase";
import { MessageCircle } from "lucide-react";

export default function MessagesList() {
  const [messages, setMessages] = useState<MessageRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) {
      setError("Messages not configured.");
      setLoading(false);
      return;
    }
    const db = supabase;

    async function fetchMessages() {
      const { data, error: e } = await db
        .from("messages")
        .select("id, name, email, message, created_at")
        .order("created_at", { ascending: false });
      if (e) {
        setError(e.message);
        setLoading(false);
        return;
      }
      setMessages((data as MessageRow[]) ?? []);
      setLoading(false);
    }

    fetchMessages();

    const channel = db
      .channel("messages-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages" },
        (payload) => {
          setMessages((prev) => [payload.new as MessageRow, ...prev]);
        }
      )
      .subscribe();

    return () => {
      db.removeChannel(channel);
    };
  }, []);

  if (error) {
    return (
      <p className="text-sm text-gray-500 py-4">
        {error}
      </p>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-gray-500 py-4">
        <span className="animate-pulse">Loading messages…</span>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 text-gray-500 py-6">
        <MessageCircle size={32} className="text-gray-300" />
        <p className="text-sm">No messages yet. Be the first to say hi!</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {messages.map((m) => (
        <li
          key={m.id}
          className="p-4 rounded-xl bg-gray-50 border border-gray-100"
        >
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-semibold text-gray-900">{m.name}</span>
            {m.email && (
              <span className="text-xs text-gray-400">{m.email}</span>
            )}
            <span className="text-xs text-gray-400 ml-auto">
              {new Date(m.created_at).toLocaleDateString(undefined, {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </span>
          </div>
          <p className="text-[13px] text-gray-700 mt-1.5 whitespace-pre-wrap">
            {m.message}
          </p>
        </li>
      ))}
    </ul>
  );
}
