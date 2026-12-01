"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/brand";
import { navigation } from "@/lib/site-content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-section]"));
    let frame: number | null = null;
    const update = () => {
      let next = "home";
      const threshold = Math.max(115, window.innerHeight * 0.25);
      for (const section of sections) {
        if (section.getBoundingClientRect().top > threshold) break;
        next = section.id;
      }
      setActive(next);
      frame = null;
    };
    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ label, id }) => (
            <a key={id} className="nav-link" href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
          ))}
        </nav>
        <a className="button button-primary button-header" href="#contact">
          Get in touch <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          ref={trigger}
        >
          {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
        <div className="shell mobile-nav-inner">
          {navigation.map(({ label, id }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="button button-primary" href="#contact" onClick={() => setOpen(false)}>
            Get in touch <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
