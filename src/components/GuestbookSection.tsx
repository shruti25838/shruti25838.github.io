"use client";

import { useState } from "react";
import { getSupabase } from "@/lib/supabase";
import MessageForm from "./MessageForm";
import MessagesList from "./MessagesList";
import { MessageCircle, ArrowRight } from "lucide-react";

export default function GuestbookSection() {
  const [key, setKey] = useState(0);
  const supabase = getSupabase();

  async function handleSubmit(name: string, email: string, message: string) {
    if (!supabase) throw new Error("Messages are not configured. Add Supabase keys to .env.local.");
    const { error } = await supabase.from("messages").insert({
      name,
      email: email || null,
      message,
    });
    if (error) throw new Error(error.message);
    setKey((k) => k + 1);
  }

  if (!supabase) {
    return (
      <section className="max-w-[600px] mx-auto px-4 py-12 border-t border-gray-100">
        <p className="text-sm text-gray-500 text-center">
          To enable the guestbook, add <code className="bg-gray-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
          <code className="bg-gray-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code className="bg-gray-100 px-1 rounded">.env.local</code> and create the <code className="bg-gray-100 px-1 rounded">messages</code> table. See README.
        </p>
      </section>
    );
  }

  return (
    <section className="max-w-[600px] mx-auto px-4 py-12 border-t border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <MessageCircle size={22} className="text-[#e60023]" />
        <h2 className="text-xl font-bold text-gray-900">Leave a message</h2>
      </div>
      <p className="text-sm text-gray-600 mb-6">
        Say hi, ask a question, or share feedback. I’ll see it in my inbox in real time.
      </p>
      <MessageForm key={key} onSubmit={handleSubmit} />

      <div className="mt-10">
        <a
          href="/messages/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#e60023] hover:underline"
        >
          View all messages (your inbox)
          <ArrowRight size={14} />
        </a>
      </div>
    </section>
  );
}
