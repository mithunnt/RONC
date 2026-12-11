"use client";

import { useState } from "react";

const LINKS = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Ministries", "#ministries"],
  ["Leadership", "#leadership"],
  ["Visit", "#visit"],
];

export function Nav({ logoUrl }: { logoUrl?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap nav">
        <a className="brand" href="#top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {logoUrl && <img src={logoUrl} alt="Rock of the Nations Church logo" />}
          <span>Rock of the Nations</span>
        </a>
        <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          ☰
        </button>
        <nav className={`links${open ? " open" : ""}`} onClick={() => setOpen(false)}>
          {LINKS.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
          <a className="btn btn-navy" href="#give" style={{ padding: "9px 20px", color: "#fff" }}>Give</a>
        </nav>
      </div>
    </header>
  );
}
