"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const askAgent = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResponse("");
    
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        body: JSON.stringify({ question: input }),
      });
      const data = await res.json();
      setResponse(data.answer || data.error);
    } catch (err) {
      setResponse("Error connecting to server.");
    }
    
    setLoading(false);
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-8 lg:p-24 bg-zinc-950 text-white">
      <h1 className="text-3xl font-bold mb-8">IIT Tutor Agent</h1>
      
      <div className="w-full max-w-2xl flex gap-2 mb-8">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && askAgent()}
          placeholder="Ask a JEE math/physics question..."
          className="flex-1 p-4 rounded-lg bg-zinc-900 border border-zinc-700 text-white focus:outline-none focus:border-blue-500"
        />
        <button
          onClick={askAgent}
          disabled={loading}
          className="bg-blue-600 px-6 py-4 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {loading ? "Thinking..." : "Ask"}
        </button>
      </div>

      {response && (
        <div className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 p-6 rounded-lg whitespace-pre-wrap leading-relaxed">
          {response}
        </div>
      )}
    </main>
  );
}