"use client";

import { useState } from "react";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "./Icon";

export function CopyButton({ value, label, className = "btn" }: { value: string; label: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.prompt("Copy", value);
    }
  };
  return (
    <button type="button" className={className} onClick={copy}>
      <Icon icon={copied ? faCheck : faCopy} />
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}
