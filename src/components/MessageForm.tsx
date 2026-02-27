"use client";

import { useState } from "react";

interface MessageFormProps {
  onSubmit: (name: string, email: string, message: string) => Promise<void>;
  disabled?: boolean;
}

export default function MessageForm({ onSubmit, disabled }: MessageFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setErrorMsg("Name and message are required.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setErrorMsg("");
    try {
      await onSubmit(name.trim(), email.trim(), message.trim());
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to send message.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label htmlFor="msg-name" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
          Name
        </label>
        <input
          id="msg-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          disabled={disabled}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e60023]/30 focus:border-[#e60023] disabled:opacity-50"
        />
      </div>
      <div>
        <label htmlFor="msg-email" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
          Email <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          id="msg-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          disabled={disabled}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e60023]/30 focus:border-[#e60023] disabled:opacity-50"
        />
      </div>
      <div>
        <label htmlFor="msg-body" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
          Message
        </label>
        <textarea
          id="msg-body"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Leave a message..."
          rows={4}
          disabled={disabled}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e60023]/30 focus:border-[#e60023] resize-y min-h-[100px] disabled:opacity-50"
        />
      </div>
      {status === "success" && (
        <p className="text-sm text-green-600 font-medium">
          Message sent! I&apos;ll see it in my inbox.
        </p>
      )}
      {status === "error" && errorMsg && (
        <p className="text-sm text-red-600 font-medium">{errorMsg}</p>
      )}
      <button
        type="submit"
        disabled={disabled || status === "sending"}
        className="w-full sm:w-auto px-6 py-2.5 bg-[#e60023] text-white text-sm font-bold rounded-full hover:bg-[#ad081b] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
