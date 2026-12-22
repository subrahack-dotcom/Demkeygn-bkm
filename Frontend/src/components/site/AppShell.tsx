// The signed-in frame shared by every dashboard page: side menu, top bar, and the colour and language pickers.
// The markup and class names mirror the original site so its stylesheet (src/styles/app.css) applies unchanged.
import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import appCss from "@/styles/app.css?raw";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const [popOpen, setPopOpen] = useState(false);
  const [sheet, setSheet] = useState<"colours" | "language" | null>(null);
  const [theme, setTheme] = useState("mono");
  const [lang, setLang] = useState("en");
  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeSheet = () => {
    setSheet(null);
    burgerRef.current?.focus();
  };
  const pickTheme = (name: string) => {
    setTheme(name);
    localStorage.setItem("theme", name);
    closeSheet();
  };
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setTheme(saved);
  }, []);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!popOpen && !sheet && !menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPopOpen(false);
      setSheet(null);
      setMenuOpen(false);
      burgerRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [popOpen, sheet, menuOpen]);

  return (
    <>
      <style>{appCss}</style>
      <svg width="0" height="0" style={{ position: "absolute" } as CSSProperties}><symbol id="i-sun" viewBox="0 0 24 24"><path d="M12 8a4 4 0 1 0 .1 0M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></symbol>
      <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></symbol>
      <symbol id="i-power" viewBox="0 0 24 24"><path d="M12 3v9M7 6a8 8 0 1 0 10 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></symbol>
      <symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-card" viewBox="0 0 24 24"><path d="M3 6h18v12H3zM3 10h18M7 15h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-cart" viewBox="0 0 24 24"><path d="M3 4h3l2 11h10l3-8H7M10 20h.1M17 20h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-key" viewBox="0 0 24 24"><path d="M14 10a5 5 0 1 0-4 4l1 0 2-2 2 2v3h3v3h3v-4l-7-6M7 8h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-doc" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-gift" viewBox="0 0 24 24"><path d="M4 10h16v11H4zM3 7h18v3H3zM12 7v14M12 7C5 7 7 0 12 7c5-7 7 0 0 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-code" viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-gear" viewBox="0 0 24 24"><path d="M12 9a3 3 0 1 0 .1 0M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M18.4 5.6l-2 2M7.6 16.4l-2 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-wallet" viewBox="0 0 24 24"><path d="M4 7h15v13H4zM4 7l12-4v4M15 13h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-user" viewBox="0 0 24 24"><path d="M12 4a4 4 0 1 0 .1 0M4 21c1-9 15-9 16 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 10-13h-7z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-bell" viewBox="0 0 24 24"><path d="M6 17V10a6 6 0 0 1 12 0v7l2 1H4zM10 21h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-lock" viewBox="0 0 24 24"><path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-cal" viewBox="0 0 24 24"><path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-medal" viewBox="0 0 24 24"><path d="M12 9a6 6 0 1 0 .1 0M9 10L6 2h5l1 3 1-3h5l-3 8M12 13v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2 12q10-14 20 0q-10 14-20 0M12 9a3 3 0 1 0 .1 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-clock" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 .1 0M12 7v5l4 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 3l10 18H2zM12 10v5M12 18h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2 7M20 4v7h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 4h16v13H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-save" viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 20h16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-ok" viewBox="0 0 24 24"><path d="M4 12l6 6L20 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-bot" viewBox="0 0 24 24"><path d="M5 8h14v12H5zM12 4v4M12 4h.1M9 13h.1M15 13h.1M9 17h6M2 13v3M22 13v3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-hourglass" viewBox="0 0 24 24"><path d="M6 3h12M6 21h12M8 3c0 5 8 7 8 9s-8 4-8 9M16 3c0 5-8 7-8 9s8 4 8 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-hash" viewBox="0 0 24 24"><path d="M9 4L7 20M17 4l-2 16M4 9h16M3 15h16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-rocket" viewBox="0 0 24 24"><path d="M12 2c4 3 5 8 3 13H9C7 10 8 5 12 2zM12 8h.1M9 12l-4 4v3l4-2M15 12l4 4v3l-4-2M10 19l2 3 2-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-wrench" viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0 5 5L21 21H3l1.3-9.7a4 4 0 0 0 5-5zM9 3h6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3M20 16V6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="i-play" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M10 8.5l5.5 3.5-5.5 3.5z" fill="currentColor" /></symbol>
      <symbol id="c-folder" viewBox="0 0 24 24"><path d="M3 6h6l2 2h10v11H3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-gamepad" viewBox="0 0 24 24"><path d="M7 7h10a5 5 0 0 1 4 10c-2 2-4-2-6-2H9c-2 0-4 4-6 2A5 5 0 0 1 7 7zM8 10v4M6 12h4M16 11h.1M18 13h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-target" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 .1 0M12 8a4 4 0 1 0 .1 0M12 1v4M12 19v4M1 12h4M19 12h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-crosshair" viewBox="0 0 24 24"><path d="M12 5a7 7 0 1 0 .1 0M12 2v7M12 15v7M2 12h7M15 12h7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-phone" viewBox="0 0 24 24"><path d="M7 2h10v20H7zM11 18h2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-android" viewBox="0 0 24 24"><path d="M6 11a6 6 0 0 1 12 0v7H6zM8 3l2 3M16 3l-2 3M10 9h.1M14 9h.1M9 18v3M15 18v3M3 11v5M21 11v5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-apple" viewBox="0 0 24 24"><path d="M12 7c-2-2-7-2-7 4s4 11 7 9c3 2 7-3 7-9s-5-6-7-4zM12 7c0-3 2-4 4-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-monitor" viewBox="0 0 24 24"><path d="M3 4h18v12H3zM8 21h8M12 16v5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-laptop" viewBox="0 0 24 24"><path d="M5 5h14v10H5zM2 19h20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-terminal" viewBox="0 0 24 24"><path d="M3 4h18v16H3zM7 9l3 3-3 3M13 15h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-root" viewBox="0 0 24 24"><path d="M12 3v10M12 13c0 4-6 3-6 8M12 13c0 4 6 3 6 8M8 7l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-tree" viewBox="0 0 24 24"><path d="M12 2l6 8h-3l5 7H4l5-7H6zM12 17v5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-lock" viewBox="0 0 24 24"><path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-unlock" viewBox="0 0 24 24"><path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-key" viewBox="0 0 24 24"><path d="M8 11a4 4 0 1 0 .1 0M11 12l10-9M17 7l3 3M14 10l2 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-crown" viewBox="0 0 24 24"><path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-star" viewBox="0 0 24 24"><path d="M12 3l3 6 6 1-4.5 4.500 1 6.5-5.500-3-5.500 3 1-6.500L3 10l6-1z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-bolt" viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-fire" viewBox="0 0 24 24"><path d="M12 22c-4 0-7-3-7-7 0-5 5-7 5-13 4 3 3 6 3 8 1 0 2-1 2-3 3 3 4 5 4 8 0 4-3 7-7 7z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-diamond" viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9zM2 9h20M9 9l3 12 3-12-3-6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-rocket" viewBox="0 0 24 24"><path d="M12 2c4 3 5 8 3 13H9C7 10 8 5 12 2zM12 8h.1M9 12l-4 4v3l4-2M15 12l4 4v3l-4-2M10 19l2 3 2-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-eye" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 .1 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-skull" viewBox="0 0 24 24"><path d="M5 11a7 7 0 0 1 14 0v4l-3 2v4H8v-4l-3-2zM9 11h.1M15 11h.1M11 21v-2M13 21v-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-sword" viewBox="0 0 24 24"><path d="M20 3h-5L5 13l6 6L20 9zM4 14l6 6M7 17l-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-car" viewBox="0 0 24 24"><path d="M3 17v-5l3-6h12l3 6v5zM3 12h18M6 17v3M18 17v3M7 14.500h.1M17 14.500h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-globe" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 .1 0M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-wifi" viewBox="0 0 24 24"><path d="M2 9c6-6 14-6 20 0M5 13c4-4 10-4 14 0M9 17c2-2 4-2 6 0M12 21h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-server" viewBox="0 0 24 24"><path d="M3 4h18v7H3zM3 13h18v7H3zM7 7.500h.1M7 16.500h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-cloud" viewBox="0 0 24 24"><path d="M7 19a5 5 0 0 1-1-10 6 6 0 0 1 11.500 1A4.500 4.500 0 0 1 17 19z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-bot" viewBox="0 0 24 24"><path d="M5 8h14v12H5zM12 4v4M12 4h.1M9 13h.1M15 13h.1M9 17h6M2 13v3M22 13v3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-send" viewBox="0 0 24 24"><path d="M21 3L3 10l7 3 3 7zM10 13L21 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-chat" viewBox="0 0 24 24"><path d="M4 4h16v12H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-music" viewBox="0 0 24 24"><path d="M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-video" viewBox="0 0 24 24"><path d="M3 6h12v12H3zM15 10l6-3v10l-6-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-gift" viewBox="0 0 24 24"><path d="M4 10h16v11H4zM3 7h18v3H3zM12 7v14M12 7C5 7 7 0 12 7c5-7 7 0 0 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-cart" viewBox="0 0 24 24"><path d="M3 4h3l2 11h10l3-8H7M10 20h.1M17 20h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-tag" viewBox="0 0 24 24"><path d="M3 3h8l10 10-8 8L3 11zM8 8h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-box" viewBox="0 0 24 24"><path d="M12 3l9 5v9l-9 5-9-5V8zM3 8l9 5 9-5M12 13v9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-wallet" viewBox="0 0 24 24"><path d="M4 7h15v13H4zM4 7l12-4v4M15 13h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-clock" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 .1 0M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-tool" viewBox="0 0 24 24"><path d="M14 7a4 4 0 0 1 6-3l-3 3 1 3 3 1 2-3a5 5 0 0 1-7 6L8 22l-4-4 8-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="c-heart" viewBox="0 0 24 24"><path d="M12 21C2 14 2 8 4 5.500S10 3 12 7c2-4 6-4 8-1.500S22 14 12 21z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol></svg>
      <div id="app">
        <div className={menuOpen ? "shade open" : "shade"} id="shade" onClick={() => setMenuOpen(false)} />
        <aside className={menuOpen ? "side open" : "side"} id="side">{" "}
        <div className="side-head"><i className="ava">{"S"}</i>
        <div><b>{"subrajitn0u"}</b>
        <small>{"Member"}</small></div>
        <button className="burger x" aria-label="Close menu" onClick={() => setMenuOpen(false)}><svg className="ic"><use href="#i-x" /></svg></button></div>{" "}
        <Link className="wcard" to="/add-funds">{" "}
        <span className="wl"><svg className="ic"><use href="#i-wallet" /></svg>{"Balance"}</span>{" "}
        <b className="notranslate">{"₹0.00"}</b>{" "}
        <span className="wa"><i><svg className="ic"><use href="#i-plus" /></svg></i>{"Add Funds"}</span>{" "}</Link>{" "}
        <nav className="nav">{" "}
        <Link to="/" className={pathname === "/" ? "on" : ""}><svg className="ic"><use href="#i-home" /></svg>{" Dashboard"}</Link>{" "}
        <Link to="/add-funds" className={pathname === "/add-funds" ? "on" : ""}><svg className="ic"><use href="#i-wallet" /></svg>{" Add Funds"}</Link>{" "}
        <Link to="/store" className={pathname === "/store" ? "on" : ""}><svg className="ic"><use href="#i-key" /></svg>{" Buy Keys"}</Link>{" "}
        <Link to="/numbers" className={pathname === "/numbers" ? "on" : ""}><svg className="ic" viewBox="0 0 24 24"><path d="M7 2h10v20H7zM11 18h2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>{" Virtual Numbers"}</Link>{" "}
        <Link to="/bot-hosting" className={pathname === "/bot-hosting" ? "on" : ""}><svg className="ic"><use href="#i-bot" /></svg>{" Bot Hosting"}</Link>{" "}
        <Link to="/keys" className={pathname === "/keys" ? "on" : ""}><svg className="ic"><use href="#i-doc" /></svg>{" Key History"}</Link>{" "}
        <Link to="/deposits" className={pathname === "/deposits" ? "on" : ""}><svg className="ic"><use href="#i-card" /></svg>{" Transactions"}</Link>{" "}
        <Link to="/refer" className={pathname === "/refer" ? "on" : ""}><svg className="ic"><use href="#i-gift" /></svg>{" Refer & Earn"}</Link>{" "}
        <Link to="/reseller" className={pathname === "/reseller" ? "on" : ""}><svg className="ic"><use href="#i-code" /></svg>{" API Access"}</Link>{" "}
        <Link to="/settings" className={pathname === "/settings" ? "on" : ""}><svg className="ic"><use href="#i-lock" /></svg>{" Account & Security"}</Link>{" "}</nav>{" "}
        <Link className="out" to="/logout"><svg className="ic"><use href="#i-power" /></svg>{" Logout"}</Link>{" "}</aside>
        <div className="main">
          <header className="top">{" "}
          <button className="burger menu" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><svg className="ic"><use href="#i-menu" /></svg></button>{" "}
          <Link className="brand" to="/"><i>{"K"}</i>
          <span><b>{"Keygen"}</b>
          <small>{"subrajitn0u@gmail.com"}</small></span></Link>{" "}
          <div className="tools"><Link className="wallet" to="/add-funds"><svg className="ic"><use href="#i-wallet" /></svg>{"₹0.00"}</Link>
          <button className="burger" data-themes="" aria-label="Colours and language" aria-haspopup="menu" aria-expanded={popOpen} ref={burgerRef} onClick={() => setPopOpen((open) => !open)}><svg className="ic"><use href="#i-sun" /></svg></button></div>{" "}</header>
          {children}
        </div>
      </div>
      <div className="loadbar" />
      <div className="toasts" />
      {popOpen && <div style={{ position: "fixed", inset: 0, zIndex: 9 }} aria-hidden="true" onClick={() => setPopOpen(false)} />}
      <div className="pop" id="pop" hidden={!popOpen} style={{ top: 58, right: 14 }}><button type="button" data-open="sheet" onClick={() => { setPopOpen(false); setSheet("colours"); }}><i className="dot" />{"Colours"}</button>
      <button type="button" data-open="langsheet" onClick={() => { setPopOpen(false); setSheet("language"); }}><i className="notranslate">{"A/अ"}</i>{"Language"}</button>
      <button type="button" data-install="" hidden><i><svg className="ic"><use href="#i-bolt" /></svg></i>{"Install app"}</button></div>
      <div className={sheet ? "shade open" : "shade"} id="tshade" onClick={closeSheet} />
      <div className="sheet" id="sheet" role="dialog" aria-label="Colours" aria-modal="true" hidden={sheet !== "colours"}>{" "}
      <div className="sh-head"><div><h2>{"Colours"}</h2>
      <p>{"Pick a theme for the whole site"}</p></div>
      <button type="button" className="sh-x" data-close="" aria-label="Close" onClick={closeSheet}><svg className="ic"><use href="#i-x" /></svg></button></div>{" "}
      <div className="swatches"><button type="button" data-set="ruby" aria-pressed={theme === "ruby"} onClick={() => pickTheme("ruby")}><i style={{ background: "linear-gradient(135deg,#e5484d,#a61b26)" } as CSSProperties} />{"Red"}</button>
      <button type="button" data-set="gold" aria-pressed={theme === "gold"} onClick={() => pickTheme("gold")}><i style={{ background: "linear-gradient(135deg,#c9a96f,#9c7c45)" } as CSSProperties} />{"Sandstone"}</button>
      <button type="button" data-set="emerald" aria-pressed={theme === "emerald"} onClick={() => pickTheme("emerald")}><i style={{ background: "linear-gradient(135deg,#10b981,#a3e635)" } as CSSProperties} />{"Emerald"}</button>
      <button type="button" data-set="violet" aria-pressed={theme === "violet"} onClick={() => pickTheme("violet")}><i style={{ background: "linear-gradient(135deg,#8b5cf6,#22d3ee)" } as CSSProperties} />{"Violet"}</button>
      <button type="button" data-set="aurora" aria-pressed={theme === "aurora"} onClick={() => pickTheme("aurora")}><i style={{ background: "linear-gradient(135deg,#a78bfa,#5eead4)" } as CSSProperties} />{"Aurora"}</button>
      <button type="button" data-set="ocean" aria-pressed={theme === "ocean"} onClick={() => pickTheme("ocean")}><i style={{ background: "linear-gradient(135deg,#3b82f6,#22d3ee)" } as CSSProperties} />{"Ocean"}</button>
      <button type="button" data-set="sunset" aria-pressed={theme === "sunset"} onClick={() => pickTheme("sunset")}><i style={{ background: "linear-gradient(135deg,#f97316,#facc15)" } as CSSProperties} />{"Sunset"}</button>
      <button type="button" data-set="rose" aria-pressed={theme === "rose"} onClick={() => pickTheme("rose")}><i style={{ background: "linear-gradient(135deg,#ec4899,#f472b6)" } as CSSProperties} />{"Rose"}</button>
      <button type="button" data-set="indigo" aria-pressed={theme === "indigo"} onClick={() => pickTheme("indigo")}><i style={{ background: "linear-gradient(135deg,#6366f1,#3b82f6)" } as CSSProperties} />{"Indigo"}</button>
      <button type="button" data-set="teal" aria-pressed={theme === "teal"} onClick={() => pickTheme("teal")}><i style={{ background: "linear-gradient(135deg,#0d9488,#06b6d4)" } as CSSProperties} />{"Teal"}</button>
      <button type="button" data-set="mono" aria-pressed={theme === "mono"} onClick={() => pickTheme("mono")}><i style={{ background: "linear-gradient(135deg,#f4f4f5,#a1a1aa)" } as CSSProperties} />{"Midnight"}</button>
      <button type="button" data-set="light" aria-pressed={theme === "light"} onClick={() => pickTheme("light")}><i style={{ background: "linear-gradient(135deg,#ffffff,#2563eb)" } as CSSProperties} />{"Light"}</button></div>{" "}</div>
      <div className="sheet" id="langsheet" role="dialog" aria-label="Language" aria-modal="true" hidden={sheet !== "language"}>{" "}
      <div className="sh-head"><div><h2>{"Language"}</h2>
      <p>{"Choose how the site is shown"}</p></div>
      <button type="button" className="sh-x" data-close="" aria-label="Close" onClick={closeSheet}><svg className="ic"><use href="#i-x" /></svg></button></div>{" "}
      <div className="swatches notranslate"><button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => { setLang("en"); closeSheet(); }}>{"English"}</button>
      <button type="button" data-lang="hi" aria-pressed={lang === "hi"} onClick={() => { setLang("hi"); closeSheet(); }}>{"हिन्दी"}</button>
      <button type="button" data-lang="bn" aria-pressed={lang === "bn"} onClick={() => { setLang("bn"); closeSheet(); }}>{"বাংলা"}</button>
      <button type="button" data-lang="ur" aria-pressed={lang === "ur"} onClick={() => { setLang("ur"); closeSheet(); }}>{"اردو"}</button>
      <button type="button" data-lang="ne" aria-pressed={lang === "ne"} onClick={() => { setLang("ne"); closeSheet(); }}>{"नेपाली"}</button>
      <button type="button" data-lang="si" aria-pressed={lang === "si"} onClick={() => { setLang("si"); closeSheet(); }}>{"සිංහල"}</button>
      <button type="button" data-lang="id" aria-pressed={lang === "id"} onClick={() => { setLang("id"); closeSheet(); }}>{"Bahasa Indonesia"}</button>
      <button type="button" data-lang="ms" aria-pressed={lang === "ms"} onClick={() => { setLang("ms"); closeSheet(); }}>{"Bahasa Melayu"}</button>
      <button type="button" data-lang="th" aria-pressed={lang === "th"} onClick={() => { setLang("th"); closeSheet(); }}>{"ไทย"}</button>
      <button type="button" data-lang="vi" aria-pressed={lang === "vi"} onClick={() => { setLang("vi"); closeSheet(); }}>{"Tiếng Việt"}</button>
      <button type="button" data-lang="tl" aria-pressed={lang === "tl"} onClick={() => { setLang("tl"); closeSheet(); }}>{"Filipino"}</button>
      <button type="button" data-lang="my" aria-pressed={lang === "my"} onClick={() => { setLang("my"); closeSheet(); }}>{"မြန်မာ"}</button>
      <button type="button" data-lang="km" aria-pressed={lang === "km"} onClick={() => { setLang("km"); closeSheet(); }}>{"ខ្មែរ"}</button>
      <button type="button" data-lang="pt" aria-pressed={lang === "pt"} onClick={() => { setLang("pt"); closeSheet(); }}>{"Português"}</button>
      <button type="button" data-lang="es" aria-pressed={lang === "es"} onClick={() => { setLang("es"); closeSheet(); }}>{"Español"}</button>
      <button type="button" data-lang="ar" aria-pressed={lang === "ar"} onClick={() => { setLang("ar"); closeSheet(); }}>{"العربية"}</button>
      <button type="button" data-lang="fa" aria-pressed={lang === "fa"} onClick={() => { setLang("fa"); closeSheet(); }}>{"فارسی"}</button>
      <button type="button" data-lang="tr" aria-pressed={lang === "tr"} onClick={() => { setLang("tr"); closeSheet(); }}>{"Türkçe"}</button>
      <button type="button" data-lang="ru" aria-pressed={lang === "ru"} onClick={() => { setLang("ru"); closeSheet(); }}>{"Русский"}</button>
      <button type="button" data-lang="fr" aria-pressed={lang === "fr"} onClick={() => { setLang("fr"); closeSheet(); }}>{"Français"}</button>
      <button type="button" data-lang="de" aria-pressed={lang === "de"} onClick={() => { setLang("de"); closeSheet(); }}>{"Deutsch"}</button>
      <button type="button" data-lang="it" aria-pressed={lang === "it"} onClick={() => { setLang("it"); closeSheet(); }}>{"Italiano"}</button>
      <button type="button" data-lang="ja" aria-pressed={lang === "ja"} onClick={() => { setLang("ja"); closeSheet(); }}>{"日本語"}</button>
      <button type="button" data-lang="ko" aria-pressed={lang === "ko"} onClick={() => { setLang("ko"); closeSheet(); }}>{"한국어"}</button>
      <button type="button" data-lang="zh-CN" aria-pressed={lang === "zh-CN"} onClick={() => { setLang("zh-CN"); closeSheet(); }}>{"简体中文"}</button></div>{" "}</div>
      <div className="sheet vsheet" id="vsheet" role="dialog" aria-label="Video guide" hidden>{" "}
      <div className="sh-head"><div><h2 id="vtitle">{"How to use"}</h2>
      <p>{"Video guide"}</p></div>
      <button type="button" className="sh-x" data-close="" aria-label="Close video"><svg className="ic"><use href="#i-x" /></svg></button></div>{" "}
      <div className="vbox" id="vbox" />{" "}</div>
      <div id="gt" hidden />
      <div className="pwa-stack" id="pwaStack" />
    </>
  );
}
