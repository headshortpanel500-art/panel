"use client";

import { useRouter } from "next/navigation";

export default function SuccessPage() {
  const router = useRouter();

  // Redirection টাইমার সরিয়ে দেওয়া হয়েছে যাতে ইউজার এই পেজেই থাকে।

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center text-white font-sans p-6 overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-green-900/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-900/10 rounded-full blur-[120px]" />

      <div className="max-w-md w-full text-center space-y-8 animate-in fade-in zoom-in duration-700 z-10">
        
        {/* Animated Checkmark */}
        <div className="relative flex items-center justify-center">
          <div className="absolute w-32 h-32 bg-green-500/20 rounded-full animate-ping" />
          <div className="relative w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(34,197,94,0.4)] border border-green-400/50">
            <span className="text-5xl drop-shadow-lg">✅</span>
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-5xl font-black italic tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
            Access <span className="text-green-500">Granted</span>
          </h1>
          <div className="flex items-center justify-center gap-2">
            <span className="h-[1px] w-8 bg-gray-800"></span>
            <p className="text-gray-500 text-[10px] font-mono tracking-[3px] uppercase">Connection Established</p>
            <span className="h-[1px] w-8 bg-gray-800"></span>
          </div>
        </div>

        {/* Status Box */}
        <div className="bg-[#0f172a]/40 backdrop-blur-2xl border border-green-500/20 p-8 rounded-[2.5rem] shadow-2xl relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-[2.5rem] blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
          
          <div className="relative">
            <p className="text-xs text-green-400 uppercase tracking-[4px] font-black mb-6">
              Authentication Success
            </p>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-500 border-b border-white/5 pb-2">
                <span>Kernel Status</span>
                <span className="text-green-500">Active</span>
              </div>
              <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-500 border-b border-white/5 pb-2">
                <span>Memory Link</span>
                <span className="text-green-500">Secured</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden border border-white/5">
              <div className="bg-gradient-to-r from-green-500 to-cyan-500 h-full w-full" style={{
                animation: 'load 2.5s cubic-bezier(0.4, 0, 0.2, 1) forwards'
              }} />
            </div>
            
            <p className="mt-4 text-[9px] text-gray-600 uppercase tracking-widest animate-pulse">
              System Ready for Operation
            </p>
          </div>
        </div>

        {/* Close/Back Option */}
        <button 
          onClick={() => router.push("/")}
          className="group flex items-center justify-center gap-2 mx-auto text-gray-600 hover:text-white transition-all duration-300"
        >
          <span className="text-[10px] uppercase tracking-[4px]">Return to Login</span>
          <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>

      <style jsx>{`
        @keyframes load {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}