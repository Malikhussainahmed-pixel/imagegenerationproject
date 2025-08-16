"use client";
import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const generateImage = async () => {
    if (!prompt.trim()) return alert("Please enter a prompt!");

    setLoading(true);
    setImageUrl("");

    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      if (data.image) {
        setImageUrl(data.image);
      } else {
        alert(data.error || "Failed to generate image");
      }
    } catch (err) {
      console.error(err);
      alert("Error generating image");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-purple-900 via-indigo-800 to-pink-800 text-white px-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-pink-500 rounded-full blur-[200px] opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-[200px] opacity-30"></div>

      <div className="max-w-3xl w-full bg-white/10 backdrop-blur-lg rounded-3xl shadow-[0_0_30px_rgba(255,255,255,0.1)] p-8 border border-white/20">
        <h1 className="text-4xl font-bold text-center mb-6 tracking-wide font-[cursive]">
          ✨ Artistic AI Image Generator
        </h1>

        {/* Prompt Input */}
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Imagine your dream scene... e.g. A cyberpunk cat in neon Tokyo"
          className="w-full p-4 rounded-xl border border-white/30 bg-white/10 text-gray-100 placeholder-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
          rows={4}
        />

        {/* Generate Button */}
        <button
          onClick={generateImage}
          disabled={loading}
          className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-400 hover:to-indigo-400 transition-all font-semibold shadow-lg shadow-pink-500/30 disabled:opacity-50 animate-gradient"
        >
          {loading ? "🎨 Painting..." : "🎨 Create Artwork"}
        </button>

        {/* Output */}
        <div className="mt-8 flex flex-col items-center">
          {loading && (
            <div className="w-full h-64 bg-white/20 animate-pulse rounded-xl border border-white/30"></div>
          )}

          {!loading && imageUrl && (
            <>
              <h2 className="text-xl font-semibold mb-4">Your Masterpiece:</h2>
              <div className="p-2 bg-white/10 rounded-xl shadow-lg border border-white/20">
                <img
                  src={imageUrl}
                  alt="Generated"
                  className="rounded-lg shadow-[0_0_20px_rgba(255,255,255,0.2)] max-w-full"
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Footer */}
      <p className="mt-6 text-gray-300 text-sm">
        Powered by Google Gemini API · Designed for Dreamers 🎭
      </p>
    </main>
  );
}
