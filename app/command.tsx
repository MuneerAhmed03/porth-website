"use client";
import { useState, useRef } from "react";
import { Copy, Check } from "lucide-react";

function useCopy(value: string) {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  async function copy(selectEl?: HTMLElement | null) {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied");
    } catch {
      if (selectEl) window.getSelection()?.selectAllChildren(selectEl);
      setStatus("Copy failed");
    }
    timer.current = setTimeout(() => setStatus(""), 1800);
  }
  return { status, copy };
}

export function Command({
  value,
  prompt = false,
  label,
}: {
  value: string;
  prompt?: boolean;
  label?: string;
}) {
  const code = useRef<HTMLElement>(null);
  const { status, copy } = useCopy(value);
  return (
    <div className={prompt ? "cmd prompt" : "cmd"}>
      <code ref={code}>{value}</code>
      <button
        type="button"
        aria-label={label ?? (prompt ? "Copy prompt" : "Copy command")}
        onClick={() => copy(code.current)}
      >
        {status === "Copied" ? <Check /> : <Copy />}
        <span role="status">{status}</span>
      </button>
    </div>
  );
}

export function CopyPromptButton({
  value,
  label,
  example,
}: {
  value: string;
  label: string;
  example: string;
}) {
  const { status, copy } = useCopy(value);
  return (
    <button
      type="button"
      className="copy-prompt"
      data-example={example}
      aria-label={label}
      onClick={() => copy()}
    >
      {status === "Copied" ? <Check /> : <Copy />}
      <span className="copy-text" role="status">
        {status || "Copy prompt"}
      </span>
    </button>
  );
}

export function CopySkillUrlButton({
  value,
  label = "Copy skill URL",
}: {
  value: string;
  label?: string;
}) {
  const { status, copy } = useCopy(value);
  return (
    <button
      type="button"
      className="copy-url-inline"
      aria-label={label}
      title={label}
      onClick={() => copy()}
    >
      {status === "Copied" ? (
        <Check aria-hidden="true" />
      ) : (
        <Copy aria-hidden="true" />
      )}
      <span className="copy-status" role="status" aria-live="polite">
        {status}
      </span>
    </button>
  );
}
