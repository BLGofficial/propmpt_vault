"use client";

import { useState } from "react";
import { createClient } from "@/../lib/supabase";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setMessage({ type: "error", text: error.message });
    } else {
      setMessage({ type: "success", text: "Magic link sent! Check your email." });
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 font-mono animate-fade-up">
      <div className="w-full max-w-md space-y-8 text-center">
        <div>
          <p className="text-[#c8a96e] tracking-[0.5em] text-sm mb-2 opacity-80 uppercase">
            XYP3RN
          </p>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-[#e8e0d0] mb-4">
            VAULT
          </h1>
          <div className="h-1 w-24 bg-[#c8a96e] mx-auto opacity-50" />
        </div>

        <div className="bg-[#111111] border border-[#2a2a2a] p-8 rounded-lg shadow-2xl">
          {message ? (
            <div className={`p-4 rounded border ${message.type === "success"
                ? "bg-green-500/10 border-green-500/50 text-green-200"
                : "bg-red-500/10 border-red-500/50 text-red-200"
              }`}>
              {message.text}
              {message.type === "success" && (
                <button
                  onClick={() => setMessage(null)}
                  className="block mt-4 text-sm underline opacity-70 hover:opacity-100 mx-auto"
                >
                  Change email
                </button>
              )}
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2 text-left">
                <label htmlFor="email" className="text-xs uppercase tracking-widest text-[#c8a96e]">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded p-3 text-[#e8e0d0] focus:outline-none focus:border-[#c8a96e] transition-colors"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#c8a96e] hover:bg-[#b0945d] text-[#0a0a0a] font-bold py-3 rounded transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "SENDING..." : "SEND MAGIC LINK"}
              </button>
            </form>
          )}
        </div>

        <p className="text-[#e8e0d0]/40 text-xs">
          Secure. Private. Monospaced.
        </p>
      </div>
    </main>
  );
}
