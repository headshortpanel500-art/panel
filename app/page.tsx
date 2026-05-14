"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      // API Route এ রিকোয়েস্ট পাঠানো হচ্ছে
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        setStatus("success");
        // সাকসেস হলে ১.৫ সেকেন্ড পর success পেজে নিয়ে যাবে
        setTimeout(() => router.push("/success"), 1500);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 2000);
      }
    } catch (err) {
      console.error("Login Error:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] relative overflow-hidden font-sans selection:bg-cyan-500/30">
      
      {/* Background Neon Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-cyan-900/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-blue-900/20 rounded-full blur-[120px] animate-pulse" />

      <div className="w-full max-w-md z-10 px-4">
        <div className="bg-[#0f172a]/40 backdrop-blur-2xl border border-white/10 p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden group">
          
          {/* Subtle Inner Glow */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-cyan-500/5 blur-[60px] group-hover:bg-cyan-500/10 transition-all duration-700" />

          {/* Logo Section */}
          <div className="text-center mb-10 relative">
            <div className="inline-block p-5 rounded-3xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 mb-5 shadow-inner">
              <span className="text-4xl filter drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">🚀</span>
            </div>
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">
              ADIAT <span className="text-cyan-400">X-FORCE</span>
            </h1>
            <p className="text-gray-500 text-[10px] tracking-[5px] uppercase mt-2 font-bold">Kernel Management</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] text-gray-400 uppercase font-black tracking-widest ml-1">Identity</label>
              <input
                type="text"
                required
                className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder:text-gray-700 text-sm font-mono"
                placeholder="ADMIN USERNAME"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-gray-400 uppercase font-black tracking-widest ml-1">Access Key</label>
              <input
                type="password"
                required
                className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder:text-gray-700 text-sm font-mono"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              disabled={status === "loading" || status === "success"}
              type="submit"
              className={`w-full py-4 rounded-2xl font-black tracking-[2px] uppercase transition-all duration-500 text-sm shadow-xl ${
                status === "success" 
                ? "bg-green-500 text-white shadow-green-900/20 scale-95" 
                : status === "error"
                ? "bg-red-600 text-white animate-shake"
                : "bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-cyan-900/30 active:scale-95"
              }`}
            >
              {status === "idle" && "Authenticate"}
              {status === "loading" && "Verifying Code..."}
              {status === "success" && "Access Granted ✅"}
              {status === "error" && "Access Denied ❌"}
            </button>
          </form>

          {/* Footer Info */}
          <div className="mt-10 pt-6 border-t border-white/5 text-center">
            <p className="text-[9px] text-gray-600 uppercase tracking-[3px] leading-relaxed">
              Protected by <br/> <span className="text-gray-500">Adiat Sarker Kernel Protection</span>
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}</style>
    </div>
  );
}