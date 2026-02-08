"use client";

import { useState } from "react";
import { Link2, Copy, Check, ExternalLink, Sparkles } from "lucide-react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortened, setShortened] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShorten = async () => {
    if (!url) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/v1/shorten", {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: url,
      });
      const data = await res.json();
      setShortened(data);
    } catch (err) {
      alert("Backend bağlantısı başarısız!");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    const fullLink = `${window.location.origin}/s/${shortened.shortCode}`;
    navigator.clipboard.writeText(fullLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-[#0f172a] text-slate-200 flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-slate-950">

      {/* Arka Plan Dekorasyonu */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-xl w-full space-y-8">
        {/* Header Bölümü */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-4">
            <Sparkles size={14} />
            <span>AI-Powered URL Shortener</span>
          </div>
          <h1 className="text-5xl font-black tracking-tight text-white italic">
            Snap<span className="text-blue-500">Link</span>
          </h1>
          <p className="text-slate-400 text-lg">Uzun ve karmaşık linkleri saniyeler içinde şık hale getir.</p>
        </div>

        {/* Ana Input Alanı */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative bg-slate-900/80 backdrop-blur-xl p-2 rounded-2xl border border-slate-800 flex items-center gap-2">
            <div className="pl-4 text-slate-500">
              <Link2 size={20} />
            </div>
            <input
              type="text"
              placeholder="https://very-long-url.com/something..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder-slate-600 py-4 text-sm"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <button
              onClick={handleShorten}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 shadow-lg shadow-blue-500/20"
            >
              {loading ? "..." : "Kısalt"}
            </button>
          </div>
        </div>

        {/* Sonuç Kartı */}
        {shortened && (
          <div className="animate-[slideUp_0.4s_ease-out] bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl border border-emerald-500/20 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-500">Hazır!</p>
                <div className="flex items-center gap-2 text-xl font-mono text-white">
                  <span>snap.link/</span>
                  <span className="text-emerald-400">{shortened.shortCode}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={copyToClipboard}
                  className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors border border-slate-700"
                >
                  {copied ? <Check size={20} className="text-emerald-400" /> : <Copy size={20} />}
                </button>
                <a
                  href={`/s/${shortened.shortCode}`}
                  target="_blank"
                  className="p-3 rounded-xl bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 transition-colors border border-blue-500/20"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>

            {/* Alt Bilgi */}
            <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-500 uppercase tracking-tighter">
              <span>Original: {url.substring(0, 30)}...</span>
              <span>Clicks: {shortened.clickCount}</span>
            </div>
          </div>
        )}
      </div>

      <footer className="fixed bottom-8 text-slate-600 text-sm">
        Arda Esmekaya &copy; 2026 | Antigravity Project
      </footer>
    </main>
  );
}