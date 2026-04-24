"use client";

import { useState } from "react";
import { config } from "@/lib/wedding-config";

type Account = {
  label: string;
  bank: string;
  number: string;
  holder: string;
};

function AccountCard({ label, bank, number, holder }: Account) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded overflow-hidden" style={{ border: "1px solid var(--border)" }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-5 py-4 text-left"
        style={{ backgroundColor: "white" }}
      >
        <span className="text-sm" style={{ color: "var(--text-primary)" }}>
          {label}
        </span>
        <span style={{ color: "var(--text-secondary)", fontSize: "18px", lineHeight: 1 }}>
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div
          className="px-5 pb-5"
          style={{ borderTop: "1px solid var(--border)", backgroundColor: "#fafaf8" }}
        >
          <div className="flex justify-between items-center pt-4">
            <div className="flex flex-col gap-1">
              <p className="text-xs" style={{ color: "var(--accent)" }}>{bank}</p>
              <p className="text-sm font-medium tracking-wider" style={{ color: "var(--text-primary)" }}>
                {number}
              </p>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{holder}</p>
            </div>
            <button
              onClick={handleCopy}
              className="px-3 py-2 text-xs rounded transition-colors"
              style={{ border: "1px solid var(--border)", color: "var(--text-secondary)", minWidth: "56px" }}
            >
              {copied ? "복사됨 ✓" : "복사"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AccountSection() {
  return (
    <section
      className="px-8 py-16 mb-12"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <p
        className="text-xs tracking-widest mb-3 text-center"
        style={{ letterSpacing: "0.3em", color: "var(--text-secondary)" }}
      >
        마음 전하기
      </p>
      <p
        className="text-xs text-center mb-8"
        style={{ color: "#c5bfb8" }}
      >
        축하의 마음을 전하고 싶으신 분들께
      </p>

      <div className="flex flex-col gap-3">
        <AccountCard
          label={`신랑 ${config.groom.name}`}
          bank={config.groom.account.bank}
          number={config.groom.account.number}
          holder={config.groom.account.holder}
        />
        <AccountCard
          label={`신부 ${config.bride.name}`}
          bank={config.bride.account.bank}
          number={config.bride.account.number}
          holder={config.bride.account.holder}
        />
      </div>
    </section>
  );
}
