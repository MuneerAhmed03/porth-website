"use client";
import { useState, useRef } from "react";
import { Copy, Check } from "lucide-react";
export function Command({ value }: { value: string }) {
  const [status, set] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const code = useRef<HTMLElement>(null);
  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      set("Copied");
    } catch {
      if (code.current) window.getSelection()?.selectAllChildren(code.current);
      set("Copy manually");
    }
    timer.current = setTimeout(() => set(""), 1800);
  }
  return (
    <div className="cmd">
      <code ref={code}>{value}</code>
      <button aria-label="Copy command" onClick={copy}>
        {status === "Copied" ? <Check /> : <Copy />}
        <span role="status">{status}</span>
      </button>
    </div>
  );
}
