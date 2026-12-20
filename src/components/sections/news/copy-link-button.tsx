"use client";

import { Check, Link2 } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyLinkButton({
  url,
  label,
  copiedLabel,
  className,
}: {
  url: string;
  label: string;
  copiedLabel: string;
  className: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Presse-papiers refusé par le navigateur : on propose l'adresse à copier
      window.prompt(label, url);
    }
  };
  const Icon = copied ? Check : Link2;

  return (
    <button type="button" onClick={copy} className={className}>
      <Icon size={16} aria-hidden="true" />
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
