import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import MessagesList from "@/components/MessagesList";

export const metadata = {
  title: "Messages | Shruti Sridhar",
  description: "Guestbook messages for Shruti Sridhar",
};

export default function MessagesPage() {
  return (
    <main className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-[700px] mx-auto px-4 py-4 flex items-center gap-3">
          <Link
            href="/"
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Back to home"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </Link>
          <h1 className="text-lg font-bold text-gray-900">Messages</h1>
        </div>
      </header>

      <div className="max-w-[700px] mx-auto px-4 py-8">
        <p className="text-sm text-gray-500 mb-6">
          New messages appear here in real time. Visitors can leave a message from the home page.
        </p>
        <MessagesList />
      </div>
    </main>
  );
}
