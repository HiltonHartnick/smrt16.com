import React, { useState } from "react";

const intelligenceUrl = "https://intelligence.smrt16.co.za/";

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="s16-header">
      <div className="s16-nav-wrap">
        <a className="s16-brand" href="/" aria-label="SMRT16 home">
          <span className="s16-brand-mark">S16</span>
          <span className="s16-brand-name">SMRT16<small>TECHNOLOGY & SECURITY</small></span>
        </a>
        <button
          className={`s16-menu-toggle${open ? " is-open" : ""}`}
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="s16-primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span /><span />
        </button>
        <nav id="s16-primary-navigation" className={`s16-navigation${open ? " is-open" : ""}`} aria-label="Primary navigation">
          <a href="/" onClick={closeMenu}>Home</a>
          <a href="/#products" onClick={closeMenu}>Platforms</a>
          <a href="/#security-firewall" onClick={closeMenu}>Security Firewall</a>
          <a href={intelligenceUrl} onClick={closeMenu}>Digital Asset Intelligence</a>
          <a href="/faq" onClick={closeMenu}>FAQ</a>
          <a href="/terms" onClick={closeMenu}>Legal</a>
          <a className="s16-nav-contact" href="mailto:dev@smrt16.com" onClick={closeMenu}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
