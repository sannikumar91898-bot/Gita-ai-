// app/contact/page.tsx
"use client";

import { ArrowLeft, Mail, Send, MessageCircle, Clock } from "lucide-react";
import Link from "next/link";
import { useApp } from "../Providers";
import { useState } from "react";

export default function ContactPage() {
  const { theme } = useApp();
  const isDark = theme === "dark";
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const pageClass = isDark ? "bg-[#0B0F19] text-slate-100" : "bg-[#FEF8EF] text-slate-900";
  const cardClass = isDark ? "border-slate-800 bg-[#151E2E] shadow-xl" : "border-orange-100 bg-white shadow-xl";
  const inputClass = `mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors ${isDark ? "border-slate-700 bg-slate-800 text-white focus:border-orange-500" : "border-gray-200 bg-gray-50 text-slate-900 focus:border-orange-400"}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");

    // /api/support needs: category from its list, subject 3-120 chars,
    // message 10-4000 chars. Build the ticket body from the contact form
    // fields and cap lengths so the API never rejects a long message.
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const subject = `Contact message from ${trimmedName}`.slice(0, 120);
    const header = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n`;
    const body = `${header}${message.trim()}`.slice(0, 4000);

    try {
      const response = await fetch("/api/support", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        cache: "no-store",
        body: JSON.stringify({
          // "other" = general contact message (not a bug, payment or
          // feedback report). Guests are accepted: the API saves the
          // ticket with the supplied email and no user id.
          category: "other",
          subject,
          message: body,
          email: trimmedEmail,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || "Unable to send your message. Please try again.");
      }

      // Only now, after a successful save, show the thank-you message.
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send your message. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className={`min-h-screen w-full px-4 pb-20 pt-5 ${pageClass}`}>
      <div className="mx-auto max-w-2xl space-y-6">
        
        {/* HEADER */}
        <header className={`flex items-center gap-3 rounded-2xl border p-4 ${cardClass}`}>
          <Link href="/settings" className={`rounded-xl p-2 ${isDark ? "bg-slate-800 text-orange-400" : "bg-orange-50 text-orange-600"}`}>
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-lg font-black uppercase tracking-tight text-orange-500">Contact & Support</h1>
            <p className={`text-xs font-medium ${isDark ? "text-slate-400" : "text-gray-500"}`}>We are here to help you 24x7</p>
          </div>
        </header>

        {/* QUICK SUPPORT OPTIONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Email Card */}
          <div className={`rounded-2xl border p-6 flex flex-col items-center text-center space-y-2 ${cardClass}`}>
            <div className="h-12 w-12 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center mb-2">
              <Mail size={24} />
            </div>
            <h3 className="font-bold">Email Support</h3>
            {/* 🔥 YAHAN AAPKI NAYI ID UPDATE HO GAYI HAI 🔥 */}
            <a href="mailto:gitaaisupport@gmail.com" className="text-sm font-semibold text-orange-500 hover:underline">
              gitaaisupport@gmail.com
            </a>
            <p className={`text-xs flex items-center gap-1 mt-1 ${isDark ? "text-slate-500" : "text-gray-400"}`}>
              <Clock size={12} /> Reply within 24 hours
            </p>
          </div>

          {/* Live Chat Card */}
          <div className={`rounded-2xl border p-6 flex flex-col items-center text-center space-y-2 ${cardClass}`}>
            <div className="h-12 w-12 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center mb-2">
              <MessageCircle size={24} />
            </div>
            <h3 className="font-bold">Live AI Chat</h3>
            <p className={`text-sm ${isDark ? "text-slate-400" : "text-gray-500"}`}>Talk to Gita AI instantly</p>
            <Link href="/chat" className="text-xs font-bold text-orange-500 hover:underline mt-1">Start Chat Now →</Link>
          </div>
        </div>

        {/* MESSAGE FORM */}
        <div className={`rounded-2xl border p-6 ${cardClass}`}>
          <h2 className="text-base font-bold text-orange-500 mb-4">Send us a Message</h2>
          
          {submitted ? (
            <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-500 text-sm font-bold text-center">
              Thank you! Your message has been sent. We will get back to you soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500">Your Name</label>
                  <input type="text" required placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500">Email Address</label>
                  <input type="email" required placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Message</label>
                <textarea required placeholder="How can we help you?" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className={inputClass}></textarea>
              </div>
              {error && (
                <p role="alert" className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-bold text-center">
                  {error}
                </p>
              )}
              <button type="submit" disabled={busy} className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 py-3.5 text-sm font-bold text-white shadow-lg active:scale-[0.98] transition-transform disabled:opacity-60">
                <Send size={16} /> {busy ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>

      </div>
    </main>
  );
}