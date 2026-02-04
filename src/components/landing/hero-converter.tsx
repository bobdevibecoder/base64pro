"use client";

import { useState } from "react";
import { ArrowRight, ArrowLeftRight, Download, Copy, Check } from "lucide-react";
import { convertForward, convertBackward, detectFormat } from "@/lib/converter";

const SAMPLE_INPUT = `Hello, World!`;

const SAMPLE_OUTPUT = `SGVsbG8sIFdvcmxkIQ==`;

export function HeroConverter() {
  const [input, setInput] = useState(SAMPLE_INPUT);
  const [output, setOutput] = useState("");
  const [direction, setDirection] = useState<"text_to_base64" | "base64_to_text">("text_to_base64");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const convert = () => {
    setError("");
    try {
      if (direction === "text_to_base64") {
        setOutput(convertForward(input));
      } else {
        setOutput(convertBackward(input));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Conversion failed");
      setOutput("");
    }
  };

  const swap = () => {
    if (direction === "text_to_base64") {
      setDirection("base64_to_text");
      setInput(SAMPLE_OUTPUT);
    } else {
      setDirection("text_to_base64");
      setInput(SAMPLE_INPUT);
    }
    setOutput("");
    setError("");
  };

  const copyOutput = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadOutput = () => {
    if (!output) return;
    const ext = direction === "text_to_base64" ? "csv" : "json";
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `converted.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Direction toggle */}
      <div className="flex items-center justify-center gap-4 mb-4">
        <span className={`text-sm font-medium ${direction === "text_to_base64" ? "text-primary" : "text-muted-foreground"}`}>
          INPUT
        </span>
        <button
          onClick={swap}
          className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm hover:bg-border transition-colors"
        >
          <ArrowLeftRight className="h-4 w-4" />
          {direction === "text_to_base64" ? "→ OUTPUT" : "→ INPUT"}
        </button>
        <span className={`text-sm font-medium ${direction === "base64_to_text" ? "text-primary" : "text-muted-foreground"}`}>
          OUTPUT
        </span>
      </div>

      {/* Converter panels */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Input */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-4 py-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {direction === "text_to_base64" ? "INPUT" : "OUTPUT"}
            </span>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-64 p-4 bg-transparent font-mono text-sm resize-none focus:outline-none"
            placeholder={direction === "text_to_base64" ? "Paste your INPUT here..." : "Paste your OUTPUT here..."}
          />
        </div>

        {/* Output */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-4 py-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {direction === "text_to_base64" ? "OUTPUT Output" : "INPUT Output"}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={copyOutput}
                disabled={!output}
                className="p-1.5 rounded hover:bg-muted disabled:opacity-30 transition-colors"
                title="Copy"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
              <button
                onClick={downloadOutput}
                disabled={!output}
                className="p-1.5 rounded hover:bg-muted disabled:opacity-30 transition-colors"
                title="Download"
              >
                <Download className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <textarea
            value={output}
            readOnly
            className="w-full h-64 p-4 bg-transparent font-mono text-sm resize-none focus:outline-none"
            placeholder="Converted output will appear here..."
          />
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 px-4 py-2 text-sm text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Convert button */}
      <div className="flex justify-center mt-4">
        <button
          onClick={convert}
          className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary-hover transition-colors"
        >
          Convert Now <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
