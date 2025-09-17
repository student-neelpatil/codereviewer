import React, { useState } from "react";
import Editor from "react-simple-code-editor";
import axios from "axios";
import Markdown from "react-markdown";

const App = () => {
  const [code, setcode] = useState("");
  const [review, setreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const reviewcode = async () => {
    try {
      setLoading(true);
      setError("");
      setreview("");

      const response = await axios.post(
        "http://localhost:3000/ai/code",
        { code },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setreview(response.data); // expects backend to return string/markdown
    } catch (err) {
      console.error("Review Error:", err.message);
      setError("Failed to get review. Please check the server or API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-indigo-50 to-blue-100 p-10 font-sans text-gray-800">
      <div className="max-w-[1600px] mx-auto border border-gray-200 rounded-3xl shadow-2xl overflow-hidden flex h-[90vh] bg-white">
        
        {/* Left Panel: Code Editor */}
        <div className="w-1/2 p-10 bg-white border-r border-gray-200 flex flex-col">
          <h2 className="text-2xl font-bold text-indigo-600 mb-6">Code Editor</h2>

          <div className="bg-gray-100 h-full rounded-2xl p-6 font-mono text-base text-gray-900 shadow-inner overflow-auto">
            <Editor
              className="editor"
              value={code}
              onValueChange={(newCode) => setcode(newCode)}
              padding={10}
              highlight={(code) => code}
              style={{
                fontFamily: '"Fira Code", monospace',
                fontSize: 20,
                backgroundColor: "#f3f4f6",
                color: "#111827",
                borderRadius: "1rem",
                boxShadow: "inset 0 4px 10px rgba(0, 0, 0, 0.05)",
                outline: "none",
                minHeight: "100%",
                lineHeight: "1.6",
                overflow: "auto",
                whiteSpace: "pre",
              }}
            />
          </div>

          <button
            onClick={reviewcode}
            disabled={loading}
            className={`mt-8 self-end px-6 py-3 ${
              loading
                ? "bg-indigo-300 cursor-not-allowed"
                : "bg-indigo-500 hover:bg-indigo-600"
            } text-white font-semibold rounded-full shadow-md transition-all duration-300 text-lg`}
          >
            {loading ? "Reviewing..." : "Review Code"}
          </button>
        </div>

        {/* Right Panel: Review Output */}
        <div className="w-1/2 p-10 bg-white flex flex-col">
          <h2 className="text-2xl font-bold text-emerald-600 mb-6">Review Output</h2>

          <div className="bg-white h-full rounded-2xl p-6 border border-gray-200 text-gray-800 text-[17px] leading-relaxed shadow-inner overflow-auto custom-scroll font-sans">
            {loading ? (
              <p className="text-indigo-500 font-semibold">⏳ Reviewing your code...</p>
            ) : error ? (
              <p className="text-red-500 font-semibold">{error}</p>
            ) : review ? (
              <Markdown>
                {review}
              </Markdown>
            ) : (
              <p className="text-gray-500">No review generated yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
