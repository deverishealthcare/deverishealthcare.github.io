"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyCompanyId({ cin }: { cin: string }) {
  const [state, setState] = useState<"ready" | "copied" | "failed">("ready");

  useEffect(() => {
    if (state === "ready") return;
    const timer = window.setTimeout(() => setState("ready"), 2600);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(cin);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <>
      <button className="company-copy-button" type="button" aria-label="Copy CIN" onClick={copy}>
        {state === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
        <span>{state === "copied" ? "Copied" : state === "failed" ? "Copy manually" : "Copy CIN"}</span>
      </button>
      <span className="sr-only" role="status">{state === "copied" ? "CIN copied to clipboard." : state === "failed" ? "Unable to copy. Select the CIN and copy it manually." : ""}</span>
    </>
  );
}
