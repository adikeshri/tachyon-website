"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function CodeBlock({
  code,
  label,
  eventName,
}: {
  code: string;
  label?: string;
  eventName?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    if (eventName) trackEvent(eventName);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-border bg-[var(--code-bg)]">
      {label ? (
        <div className="border-b border-border px-4 py-2 font-mono text-xs text-muted-foreground">
          {label}
        </div>
      ) : null}
      <div className="relative">
        <pre className="overflow-x-auto px-4 py-3 text-sm leading-relaxed">
          <code className="font-mono">{code}</code>
        </pre>
        <button
          type="button"
          onClick={onCopy}
          aria-label="Copy code to clipboard"
          className="absolute right-2 top-2 inline-flex size-8 items-center justify-center rounded-md border border-border bg-background/80 text-muted-foreground transition-colors hover:text-foreground"
        >
          {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
        </button>
      </div>
    </div>
  );
}
