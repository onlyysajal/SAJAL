"use client";

import { useState } from "react";

interface CopyEmailButtonProps {
  email?: string;
  className?: string;
  label?: string;
}

export default function CopyEmailButton({
  email = "onlyy.sajal@gmail.com",
  className = "btn btn-outline",
  label = "Copy Email",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" className={className} onClick={handleCopy}>
      {copied ? "Copied!" : label}
    </button>
  );
}
