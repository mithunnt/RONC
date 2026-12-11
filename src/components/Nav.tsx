"use client";

import { useState } from "react";

const LINKS = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Ministries", "#ministries"],
  ["Leadership", "#leadership"],
  ["Visit", "#visit"],
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap nav">
        <a className="brand" href="#top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://static.wixstatic.com/media/9f328f_6e7e4a34a0f148a480e128062f112f5b~mv2.png" alt="Rock of the Nations Church logo" />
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
