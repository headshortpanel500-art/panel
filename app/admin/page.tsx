"use client";
import { useState, useEffect } from "react";

export default function AdminPanel() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [days, setDays] = useState("30");
  const [windows, setWindows] = useState("1");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // ১. ডাটাবেস থেকে ইউজার লিস্ট নিয়ে আসা
  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/users/list");
      if (!res.ok) throw new Error();
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Database connection failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ২. নতুন ইউজার তৈরি (Creation)
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/users/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        username, 
        password, 
        days: parseInt(days), 
        maxWindows: parseInt(windows) 
      }),
    });
    
    if(res.ok) {
      alert("SUCCESS: License Generated!");
      setUsername(""); setPassword("");
      fetchUsers();
    } else {
      alert("ERROR: Username might already exist!");
    }
  };

  // ৩. ইউজার ব্যান/আনব্যান (Update)
  const toggleBan = async (id: string, currentStatus: boolean) => {
    const res = await fetch("/api/users/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, isBanned: !currentStatus }),
    });
    if(res.ok) fetchUsers();
  };

  // ৪. ইউজার ডিলিট (Delete)
  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to PERMANENTLY delete this user?")) {
      const res = await fetch("/api/users/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if(res.ok) fetchUsers();
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-4 md:p-10 font-sans selection:bg-cyan-500/30">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 bg-[#0f172a]/40 border border-white/5 p-6 rounded-3xl backdrop-blur-md">
          <div>
            <h1 className="text-4xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 uppercase tracking-tighter">
              X-FORCE <span className="text-white">MASTER PANEL</span>
            </h1>
            <p className="text-gray-500 text-[10px] tracking-[4px] uppercase mt-1">Advanced User Management System</p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-6 text-center">
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Total Clients</p>
              <p className="text-2xl font-bold text-white">{users.length}</p>
            </div>
            <div className="h-10 w-[1px] bg-white/10 hidden md:block"></div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Server</p>
              <p className="text-2xl font-bold text-green-400 animate-pulse">ONLINE</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: LICENSE GENERATOR (4 Columns) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-gradient-to-b from-[#1e293b] to-[#0f172a] border border-white/10 p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[50px] -mr-16 -mt-16 group-hover:bg-cyan-500/20 transition-all"></div>
              
              <h2 className="text-xl font-black mb-8 text-white uppercase italic flex items-center gap-2">
                <span className="w-2 h-6 bg-cyan-500 rounded-full"></span> 
                Generate License
              </h2>
              
              <form onSubmit={handleCreate} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] text-cyan-400 uppercase font-black tracking-widest ml-1">Client Username</label>
                  <input type="text" className="w-full bg-black/40 border border-white/5 p-4 rounded-2xl focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all text-sm font-mono" value={username} onChange={e => setUsername(e.target.value)} required placeholder="adiat_client_01" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-cyan-400 uppercase font-black tracking-widest ml-1">Secret Key</label>
                  <input type="password" className="w-full bg-black/40 border border-white/5 p-4 rounded-2xl focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all text-sm" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold ml-1">Validity</label>
                    <select className="w-full bg-black/40 border border-white/5 p-4 rounded-2xl outline-none text-sm cursor-pointer hover:border-white/20 transition-all" value={days} onChange={e => setDays(e.target.value)}>
                      <option value="1">1 Day</option>
                      <option value="7">7 Days</option>
                      <option value="30">30 Days</option>
                      <option value="365">1 Year</option>
                      <option value="9999">Lifetime</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase font-bold ml-1">PC Limit</label>
                    <select className="w-full bg-black/40 border border-white/5 p-4 rounded-2xl outline-none text-sm cursor-pointer hover:border-white/20 transition-all" value={windows} onChange={e => setWindows(e.target.value)}>
                      <option value="1">1 Window</option>
                      <option value="2">2 Windows</option>
                      <option value="999">Unlimited</option>
                    </select>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 py-4 rounded-2xl font-black uppercase tracking-[2px] mt-4 shadow-xl shadow-cyan-900/40 transition-all active:scale-95 flex items-center justify-center gap-2">
                  Generate Access ⚡
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT: DATABASE LIST (8 Columns) */}
          <div className="lg:col-span-8">
            <div className="bg-[#0f172a]/60 border border-white/5 rounded-[2.5rem] shadow-2xl overflow-hidden backdrop-blur-sm">
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                <h2 className="text-xl font-black text-white uppercase italic tracking-widest">Active Database</h2>
                <button onClick={fetchUsers} className="text-[10px] bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 transition-all">REFRESH DATA</button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="text-gray-500 text-[10px] uppercase tracking-[3px] bg-black/20">
                    <tr>
                      <th className="px-8 py-5 font-medium">Client Info</th>
                      <th className="px-6 py-5 font-medium">Subscription</th>
                      <th className="px-6 py-5 font-medium">Status</th>
                      <th className="px-8 py-5 font-medium text-right">Control</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {loading ? (
                      <tr><td colSpan={4} className="py-20 text-center text-gray-500 font-mono italic">Synchronizing with MongoDB...</td></tr>
                    ) : users.length === 0 ? (
                      <tr><td colSpan={4} className="py-20 text-center text-gray-500 uppercase tracking-widest">No Active Licenses Found</td></tr>
                    ) : (
                      users.map((user: any) => (
                        <tr key={user._id} className="hover:bg-cyan-500/[0.03] transition-all group">
                          <td className="px-8 py-6">
                            <div className="flex flex-col">
                              <span className="text-cyan-400 font-black font-mono tracking-tighter">{user.username}</span>
                              <span className="text-[10px] text-gray-600 uppercase mt-1 italic">
                                {user.maxWindows >= 999 ? "∞ Unlimited Windows" : `Limit: ${user.maxWindows} PC Window`}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-6">
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-gray-300">
                                {new Date(user.expiry).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                              </span>
                              <span className="text-[9px] text-gray-600 uppercase">Expiry Date</span>
                            </div>
                          </td>
                          <td className="px-6 py-6">
                            <span className={`px-3 py-1 rounded-full text-[9px] font-black tracking-widest ${
                              user.isBanned 
                              ? 'bg-red-500/10 text-red-500 border border-red-500/20' 
                              : 'bg-green-500/10 text-green-400 border border-green-500/20'
                            }`}>
                              {user.isBanned ? 'BANNED' : 'ACTIVE'}
                            </span>
                          </td>
                          <td className="px-8 py-6 text-right">
                            <div className="flex justify-end gap-3 opacity-40 group-hover:opacity-100 transition-opacity">
                              <button 
                                onClick={() => toggleBan(user._id, user.isBanned)} 
                                className={`p-2 rounded-xl border transition-all ${
                                  user.isBanned 
                                  ? 'bg-green-500/10 border-green-500/20 text-green-500 hover:bg-green-500 hover:text-white' 
                                  : 'bg-orange-500/10 border-orange-500/20 text-orange-500 hover:bg-orange-500 hover:text-white'
                                }`}
                                title={user.isBanned ? "Unban" : "Ban"}
                              >
                                {user.isBanned ? '🔓' : '🚫'}
                              </button>
                              <button 
                                onClick={() => handleDelete(user._id)} 
                                className="p-2 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl hover:bg-red-600 hover:text-white transition-all"
                                title="Delete"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}