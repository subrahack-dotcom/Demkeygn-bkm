import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import capturedCSS from "../styles/pages/register.css?raw";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Register · Keygen" }] }),
  staticData: { importedDocument: { html: { "lang": "en", "data-theme": "mono" }, body: {  } } },
  component: Index,
});

function Index() {
  const [popOpen, setPopOpen] = useState(false);
  const [sheet, setSheet] = useState<"colours" | "language" | null>(null);
  const [theme, setTheme] = useState("mono");
  const [lang, setLang] = useState("en");
  const [showInstall, setShowInstall] = useState(true);
  const [showNotify, setShowNotify] = useState(true);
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
    if (!popOpen && !sheet) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPopOpen(false);
      setSheet(null);
      burgerRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [popOpen, sheet]);
  return (
    <>
      <style>{capturedCSS}</style>
      <svg className="absolute" width="0" height="0">
        <symbol id="i-sun" viewBox="0 0 24 24">
          <path d="M12 8a4 4 0 1 0 .1 0M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </symbol>
        <symbol id="i-x" viewBox="0 0 24 24">
          <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </symbol>
        <symbol id="i-power" viewBox="0 0 24 24">
          <path d="M12 3v9M7 6a8 8 0 1 0 10 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </symbol>
        <symbol id="i-home" viewBox="0 0 24 24">
          <path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-card" viewBox="0 0 24 24">
          <path d="M3 6h18v12H3zM3 10h18M7 15h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-cart" viewBox="0 0 24 24">
          <path d="M3 4h3l2 11h10l3-8H7M10 20h.1M17 20h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-key" viewBox="0 0 24 24">
          <path d="M14 10a5 5 0 1 0-4 4l1 0 2-2 2 2v3h3v3h3v-4l-7-6M7 8h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-doc" viewBox="0 0 24 24">
          <path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-gift" viewBox="0 0 24 24">
          <path d="M4 10h16v11H4zM3 7h18v3H3zM12 7v14M12 7C5 7 7 0 12 7c5-7 7 0 0 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-code" viewBox="0 0 24 24">
          <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-gear" viewBox="0 0 24 24">
          <path d="M12 9a3 3 0 1 0 .1 0M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M18.4 5.6l-2 2M7.6 16.4l-2 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-shield" viewBox="0 0 24 24">
          <path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-wallet" viewBox="0 0 24 24">
          <path d="M4 7h15v13H4zM4 7l12-4v4M15 13h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-user" viewBox="0 0 24 24">
          <path d="M12 4a4 4 0 1 0 .1 0M4 21c1-9 15-9 16 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-menu" viewBox="0 0 24 24">
          <path d="M4 7h16M4 12h16M4 17h10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-bolt" viewBox="0 0 24 24">
          <path d="M13 2L4 14h7l-1 8 10-13h-7z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-bell" viewBox="0 0 24 24">
          <path d="M6 17V10a6 6 0 0 1 12 0v7l2 1H4zM10 21h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-lock" viewBox="0 0 24 24">
          <path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-cal" viewBox="0 0 24 24">
          <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-medal" viewBox="0 0 24 24">
          <path d="M12 9a6 6 0 1 0 .1 0M9 10L6 2h5l1 3 1-3h5l-3 8M12 13v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-eye" viewBox="0 0 24 24">
          <path d="M2 12q10-14 20 0q-10 14-20 0M12 9a3 3 0 1 0 .1 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-clock" viewBox="0 0 24 24">
          <path d="M12 3a9 9 0 1 0 .1 0M12 7v5l4 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-warn" viewBox="0 0 24 24">
          <path d="M12 3l10 18H2zM12 10v5M12 18h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-refresh" viewBox="0 0 24 24">
          <path d="M20 11a8 8 0 1 0-2 7M20 4v7h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-chat" viewBox="0 0 24 24">
          <path d="M4 4h16v13H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-save" viewBox="0 0 24 24">
          <path d="M12 3v12M7 10l5 5 5-5M4 20h16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-ok" viewBox="0 0 24 24">
          <path d="M4 12l6 6L20 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-bot" viewBox="0 0 24 24">
          <path d="M5 8h14v12H5zM12 4v4M12 4h.1M9 13h.1M15 13h.1M9 17h6M2 13v3M22 13v3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-chev" viewBox="0 0 24 24">
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-hourglass" viewBox="0 0 24 24">
          <path d="M6 3h12M6 21h12M8 3c0 5 8 7 8 9s-8 4-8 9M16 3c0 5-8 7-8 9s8 4 8 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-hash" viewBox="0 0 24 24">
          <path d="M9 4L7 20M17 4l-2 16M4 9h16M3 15h16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-plus" viewBox="0 0 24 24">
          <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-rocket" viewBox="0 0 24 24">
          <path d="M12 2c4 3 5 8 3 13H9C7 10 8 5 12 2zM12 8h.1M9 12l-4 4v3l4-2M15 12l4 4v3l-4-2M10 19l2 3 2-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-wrench" viewBox="0 0 24 24">
          <path d="M14.7 6.3a4 4 0 0 0 5 5L21 21H3l1.3-9.7a4 4 0 0 0 5-5zM9 3h6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-chart" viewBox="0 0 24 24">
          <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3M20 16V6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-play" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M10 8.5l5.5 3.5-5.5 3.5z" fill="currentColor" />
        </symbol>
        <symbol id="c-folder" viewBox="0 0 24 24">
          <path d="M3 6h6l2 2h10v11H3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-gamepad" viewBox="0 0 24 24">
          <path d="M7 7h10a5 5 0 0 1 4 10c-2 2-4-2-6-2H9c-2 0-4 4-6 2A5 5 0 0 1 7 7zM8 10v4M6 12h4M16 11h.1M18 13h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-target" viewBox="0 0 24 24">
          <path d="M12 3a9 9 0 1 0 .1 0M12 8a4 4 0 1 0 .1 0M12 1v4M12 19v4M1 12h4M19 12h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-crosshair" viewBox="0 0 24 24">
          <path d="M12 5a7 7 0 1 0 .1 0M12 2v7M12 15v7M2 12h7M15 12h7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-phone" viewBox="0 0 24 24">
          <path d="M7 2h10v20H7zM11 18h2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-android" viewBox="0 0 24 24">
          <path d="M6 11a6 6 0 0 1 12 0v7H6zM8 3l2 3M16 3l-2 3M10 9h.1M14 9h.1M9 18v3M15 18v3M3 11v5M21 11v5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-apple" viewBox="0 0 24 24">
          <path d="M12 7c-2-2-7-2-7 4s4 11 7 9c3 2 7-3 7-9s-5-6-7-4zM12 7c0-3 2-4 4-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-monitor" viewBox="0 0 24 24">
          <path d="M3 4h18v12H3zM8 21h8M12 16v5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-laptop" viewBox="0 0 24 24">
          <path d="M5 5h14v10H5zM2 19h20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-terminal" viewBox="0 0 24 24">
          <path d="M3 4h18v16H3zM7 9l3 3-3 3M13 15h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-root" viewBox="0 0 24 24">
          <path d="M12 3v10M12 13c0 4-6 3-6 8M12 13c0 4 6 3 6 8M8 7l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-tree" viewBox="0 0 24 24">
          <path d="M12 2l6 8h-3l5 7H4l5-7H6zM12 17v5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-shield" viewBox="0 0 24 24">
          <path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-lock" viewBox="0 0 24 24">
          <path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-unlock" viewBox="0 0 24 24">
          <path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-key" viewBox="0 0 24 24">
          <path d="M8 11a4 4 0 1 0 .1 0M11 12l10-9M17 7l3 3M14 10l2 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-crown" viewBox="0 0 24 24">
          <path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-star" viewBox="0 0 24 24">
          <path d="M12 3l3 6 6 1-4.5 4.500 1 6.5-5.500-3-5.500 3 1-6.500L3 10l6-1z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-bolt" viewBox="0 0 24 24">
          <path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-fire" viewBox="0 0 24 24">
          <path d="M12 22c-4 0-7-3-7-7 0-5 5-7 5-13 4 3 3 6 3 8 1 0 2-1 2-3 3 3 4 5 4 8 0 4-3 7-7 7z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-diamond" viewBox="0 0 24 24">
          <path d="M6 3h12l4 6-10 12L2 9zM2 9h20M9 9l3 12 3-12-3-6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-rocket" viewBox="0 0 24 24">
          <path d="M12 2c4 3 5 8 3 13H9C7 10 8 5 12 2zM12 8h.1M9 12l-4 4v3l4-2M15 12l4 4v3l-4-2M10 19l2 3 2-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-eye" viewBox="0 0 24 24">
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 .1 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-skull" viewBox="0 0 24 24">
          <path d="M5 11a7 7 0 0 1 14 0v4l-3 2v4H8v-4l-3-2zM9 11h.1M15 11h.1M11 21v-2M13 21v-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-sword" viewBox="0 0 24 24">
          <path d="M20 3h-5L5 13l6 6L20 9zM4 14l6 6M7 17l-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-car" viewBox="0 0 24 24">
          <path d="M3 17v-5l3-6h12l3 6v5zM3 12h18M6 17v3M18 17v3M7 14.500h.1M17 14.500h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-globe" viewBox="0 0 24 24">
          <path d="M12 3a9 9 0 1 0 .1 0M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-wifi" viewBox="0 0 24 24">
          <path d="M2 9c6-6 14-6 20 0M5 13c4-4 10-4 14 0M9 17c2-2 4-2 6 0M12 21h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-server" viewBox="0 0 24 24">
          <path d="M3 4h18v7H3zM3 13h18v7H3zM7 7.500h.1M7 16.500h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-cloud" viewBox="0 0 24 24">
          <path d="M7 19a5 5 0 0 1-1-10 6 6 0 0 1 11.500 1A4.500 4.500 0 0 1 17 19z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-bot" viewBox="0 0 24 24">
          <path d="M5 8h14v12H5zM12 4v4M12 4h.1M9 13h.1M15 13h.1M9 17h6M2 13v3M22 13v3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-send" viewBox="0 0 24 24">
          <path d="M21 3L3 10l7 3 3 7zM10 13L21 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-chat" viewBox="0 0 24 24">
          <path d="M4 4h16v12H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-music" viewBox="0 0 24 24">
          <path d="M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-video" viewBox="0 0 24 24">
          <path d="M3 6h12v12H3zM15 10l6-3v10l-6-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-gift" viewBox="0 0 24 24">
          <path d="M4 10h16v11H4zM3 7h18v3H3zM12 7v14M12 7C5 7 7 0 12 7c5-7 7 0 0 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-cart" viewBox="0 0 24 24">
          <path d="M3 4h3l2 11h10l3-8H7M10 20h.1M17 20h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-tag" viewBox="0 0 24 24">
          <path d="M3 3h8l10 10-8 8L3 11zM8 8h.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-box" viewBox="0 0 24 24">
          <path d="M12 3l9 5v9l-9 5-9-5V8zM3 8l9 5 9-5M12 13v9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-wallet" viewBox="0 0 24 24">
          <path d="M4 7h15v13H4zM4 7l12-4v4M15 13h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-clock" viewBox="0 0 24 24">
          <path d="M12 3a9 9 0 1 0 .1 0M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-tool" viewBox="0 0 24 24">
          <path d="M14 7a4 4 0 0 1 6-3l-3 3 1 3 3 1 2-3a5 5 0 0 1-7 6L8 22l-4-4 8-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="c-heart" viewBox="0 0 24 24">
          <path d="M12 21C2 14 2 8 4 5.500S10 3 12 7c2-4 6-4 8-1.500S22 14 12 21z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
      </svg>
      <button className={"burger fixed right-[14px] top-[14px] w-[36px] z-5 [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-label="Colours and language" aria-haspopup="menu" aria-expanded={popOpen} ref={burgerRef} onClick={() => setPopOpen((open) => !open)}>
        <svg className="ic flex-none h-[1.25em] align-middle w-[1.25em]">
          <use {...({ href: "#i-sun" } as any)} />
        </svg>
      </button>
      <main className="au isolate min-h-dvh place-items-center">
        <ImportedSectionKeygen />
      </main>
      {popOpen && <div className="fixed inset-0 z-9" aria-hidden="true" onClick={() => setPopOpen(false)} />}
      <div className="pop bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--card2) rounded-[14px] [box-shadow:0_12px_30px_#0008] min-w-[170px] fixed z-11 [border:1px_solid_var(--line)]" id="pop" hidden={!popOpen} style={{ top: 58, right: 14 }}>
        <button className={"items-center cursor-pointer gap-[12px] w-full [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" onClick={() => { setPopOpen(false); setSheet("colours"); }}><i className="dot bg-(image:--grad) rounded-[50%] not-italic h-[18px] min-w-[18px] text-center whitespace-nowrap" />Colours</button>
        <button className={"items-center cursor-pointer gap-[12px] w-full [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" onClick={() => { setPopOpen(false); setSheet("language"); }}><i className="not-italic min-w-[28px] text-center whitespace-nowrap">A/अ</i>Language</button>
        <button className={"items-center cursor-pointer gap-[12px] w-full [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" hidden><i className="not-italic min-w-[28px] text-center whitespace-nowrap"><svg className="ic flex-none h-[1.25em] align-middle w-[1.25em]"><use {...({ href: "#i-bolt" } as any)} /></svg></i>Install app</button>
      </div>
      <div className="shade bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#000000bb] inset-0 fixed z-8" id="tshade" style={{ display: sheet ? "block" : "none" }} onClick={closeSheet} />
      <div className="sheet bottom-0 [box-shadow:0_-18px_50px_#0009] gap-0 left-0 max-h-[78vh] overflow-hidden fixed right-0 z-10" id="sheet" role="dialog" aria-label="Colours" aria-modal="true" hidden={sheet !== "colours"}>
        <div className="sh-head items-center gap-[12px]">
          <div className="flex-1 min-w-0">
            <h2 className="text-[1.12rem] leading-tight">Colours</h2>
            <p className="text-[.78rem]">Pick a theme for the whole site</p>
          </div>
          <button className={"sh-x cursor-pointer flex-none h-[34px] place-items-center w-[34px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-label="Close" onClick={closeSheet}>
            <svg className="ic flex-none h-[17px] align-middle w-[17px]">
              <use {...({ href: "#i-x" } as any)} />
            </svg>
          </button>
        </div>
        <div className="swatches gap-[8px] grid-cols-[1fr_1fr] min-h-0 overflow-auto overflow-y-auto! [overscroll-behavior:contain]">
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={theme === "ruby"} onClick={() => pickTheme("ruby")}><i className="rounded-[50%] flex-none h-[20px] w-[20px] [background:linear-gradient(135deg,_rgb(229,_72,_77),_rgb(166,_27,_38))]" />Red</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={theme === "gold"} onClick={() => pickTheme("gold")}><i className="rounded-[50%] flex-none h-[20px] w-[20px] [background:linear-gradient(135deg,_rgb(201,_169,_111),_rgb(156,_124,_69))]" />Sandstone</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={theme === "emerald"} onClick={() => pickTheme("emerald")}><i className="rounded-[50%] flex-none h-[20px] w-[20px] [background:linear-gradient(135deg,_rgb(16,_185,_129),_rgb(163,_230,_53))]" />Emerald</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={theme === "violet"} onClick={() => pickTheme("violet")}><i className="rounded-[50%] flex-none h-[20px] w-[20px] [background:linear-gradient(135deg,_rgb(139,_92,_246),_rgb(34,_211,_238))]" />Violet</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={theme === "aurora"} onClick={() => pickTheme("aurora")}><i className="rounded-[50%] flex-none h-[20px] w-[20px] [background:linear-gradient(135deg,_rgb(167,_139,_250),_rgb(94,_234,_212))]" />Aurora</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={theme === "ocean"} onClick={() => pickTheme("ocean")}><i className="rounded-[50%] flex-none h-[20px] w-[20px] [background:linear-gradient(135deg,_rgb(59,_130,_246),_rgb(34,_211,_238))]" />Ocean</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={theme === "sunset"} onClick={() => pickTheme("sunset")}><i className="rounded-[50%] flex-none h-[20px] w-[20px] [background:linear-gradient(135deg,_rgb(249,_115,_22),_rgb(250,_204,_21))]" />Sunset</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={theme === "rose"} onClick={() => pickTheme("rose")}><i className="rounded-[50%] flex-none h-[20px] w-[20px] [background:linear-gradient(135deg,_rgb(236,_72,_153),_rgb(244,_114,_182))]" />Rose</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={theme === "indigo"} onClick={() => pickTheme("indigo")}><i className="rounded-[50%] flex-none h-[20px] w-[20px] [background:linear-gradient(135deg,_rgb(99,_102,_241),_rgb(59,_130,_246))]" />Indigo</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={theme === "teal"} onClick={() => pickTheme("teal")}><i className="rounded-[50%] flex-none h-[20px] w-[20px] [background:linear-gradient(135deg,_rgb(13,_148,_136),_rgb(6,_182,_212))]" />Teal</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={theme === "mono"} onClick={() => pickTheme("mono")}><i className="rounded-[50%] flex-none h-[20px] w-[20px] [background:linear-gradient(135deg,_rgb(244,_244,_245),_rgb(161,_161,_170))]" />Midnight</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={theme === "light"} onClick={() => pickTheme("light")}><i className="rounded-[50%] flex-none h-[20px] w-[20px] [background:linear-gradient(135deg,_rgb(255,_255,_255),_rgb(37,_99,_235))]" />Light</button>
        </div>
      </div>
      <div className="sheet bottom-0 [box-shadow:0_-18px_50px_#0009] gap-0 left-0 max-h-[78vh] overflow-hidden fixed right-0 z-10" id="langsheet" role="dialog" aria-label="Language" aria-modal="true" hidden={sheet !== "language"}>
        <div className="sh-head items-center gap-[12px]">
          <div className="flex-1 min-w-0">
            <h2 className="text-[1.12rem] leading-tight">Language</h2>
            <p className="text-[.78rem]">Choose how the site is shown</p>
          </div>
          <button className={"sh-x cursor-pointer flex-none h-[34px] place-items-center w-[34px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-label="Close" onClick={closeSheet}>
            <svg className="ic flex-none h-[17px] align-middle w-[17px]">
              <use {...({ href: "#i-x" } as any)} />
            </svg>
          </button>
        </div>
        <div className="swatches gap-[8px] grid-cols-[1fr_1fr] min-h-0 overflow-auto overflow-y-auto! [overscroll-behavior:contain]">
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "en"} onClick={() => { setLang("en"); closeSheet(); }}>English</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "hi"} onClick={() => { setLang("hi"); closeSheet(); }}>हिन्दी</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "bn"} onClick={() => { setLang("bn"); closeSheet(); }}>বাংলা</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "ur"} onClick={() => { setLang("ur"); closeSheet(); }}>اردو</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "ne"} onClick={() => { setLang("ne"); closeSheet(); }}>नेपाली</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "si"} onClick={() => { setLang("si"); closeSheet(); }}>සිංහල</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "id"} onClick={() => { setLang("id"); closeSheet(); }}>Bahasa Indonesia</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "ms"} onClick={() => { setLang("ms"); closeSheet(); }}>Bahasa Melayu</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "th"} onClick={() => { setLang("th"); closeSheet(); }}>ไทย</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "vi"} onClick={() => { setLang("vi"); closeSheet(); }}>Tiếng Việt</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "tl"} onClick={() => { setLang("tl"); closeSheet(); }}>Filipino</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "my"} onClick={() => { setLang("my"); closeSheet(); }}>မြန်မာ</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "km"} onClick={() => { setLang("km"); closeSheet(); }}>ខ្មែរ</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "pt"} onClick={() => { setLang("pt"); closeSheet(); }}>Português</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "es"} onClick={() => { setLang("es"); closeSheet(); }}>Español</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "ar"} onClick={() => { setLang("ar"); closeSheet(); }}>العربية</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "fa"} onClick={() => { setLang("fa"); closeSheet(); }}>فارسی</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "tr"} onClick={() => { setLang("tr"); closeSheet(); }}>Türkçe</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "ru"} onClick={() => { setLang("ru"); closeSheet(); }}>Русский</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "fr"} onClick={() => { setLang("fr"); closeSheet(); }}>Français</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "de"} onClick={() => { setLang("de"); closeSheet(); }}>Deutsch</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "it"} onClick={() => { setLang("it"); closeSheet(); }}>Italiano</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "ja"} onClick={() => { setLang("ja"); closeSheet(); }}>日本語</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "ko"} onClick={() => { setLang("ko"); closeSheet(); }}>한국어</button>
          <button className={"items-center cursor-pointer gap-[10px] min-w-0 relative text-left [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-pressed={lang === "zh-CN"} onClick={() => { setLang("zh-CN"); closeSheet(); }}>简体中文</button>
        </div>
      </div>
      <div className="sheet vsheet bottom-0 [box-shadow:0_-18px_50px_#0009] gap-0 left-0 min-h-[330px] overflow-hidden fixed right-0 z-10 [max-height:none]" id="vsheet" role="dialog" aria-label="Video guide" hidden>
        <div className="sh-head items-center gap-[12px]">
          <div className="flex-1 min-w-0">
            <h2 className="text-[1.12rem] leading-tight" id="vtitle">How to use</h2>
            <p className="text-[.78rem]">Video guide</p>
          </div>
          <button className={"sh-x cursor-pointer flex-none h-[34px] place-items-center w-[34px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-label="Close video">
            <svg className="ic flex-none h-[17px] align-middle w-[17px]">
              <use {...({ href: "#i-x" } as any)} />
            </svg>
          </button>
        </div>
        <div className="vbox bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black rounded-[14px] min-h-0 overflow-hidden relative" id="vbox" />
      </div>
      <div id="gt" hidden />
      <div className="pwa-stack items-center bottom-[calc(14px_+_env(safe-area-inset-bottom))] flex-col gap-[8px] left-[12px] pointer-events-none fixed right-[12px] z-30" id="pwaStack">
        <div className="pwa-card items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--card2) rounded-[18px] [box-shadow:rgba(0,0,0,0.533)_0px_14px_40px] gap-[12px] max-w-[460px] pointer-events-auto w-full [border:1px_solid_var(--line)]" role="dialog" hidden={!showInstall}>
          <i className="bg-(image:--grad) rounded-[12px] flex-none not-italic h-[42px] place-items-center w-[42px]">
            <svg className="ic flex-none h-[22px] align-middle w-[22px]">
              <use {...({ href: "#i-bolt" } as any)} />
            </svg>
          </i>
          <div className="flex-1 min-w-0">
            <b className="text-[0.95rem]">App install karein</b>
            <small className="text-[0.8rem] leading-[1.3]">Home screen par app jaisa turant khule — chhota aur tez.</small>
          </div>
          <button className={"go cursor-pointer flex-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" onClick={() => setShowInstall(false)}>Install</button>
          <button className={"no cursor-pointer flex-none text-[1.3rem] h-[30px] leading-none w-[30px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-label="Close" onClick={() => setShowInstall(false)}>×</button>
        </div>
        <div className="pwa-card items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--card2) rounded-[18px] [box-shadow:rgba(0,0,0,0.533)_0px_14px_40px] gap-[12px] max-w-[460px] pointer-events-auto w-full [border:1px_solid_var(--line)]" role="dialog" hidden={!showNotify}>
          <i className="bg-(image:--grad) rounded-[12px] flex-none not-italic h-[42px] place-items-center w-[42px]">
            <svg className="ic flex-none h-[22px] align-middle w-[22px]">
              <use {...({ href: "#i-bell" } as any)} />
            </svg>
          </i>
          <div className="flex-1 min-w-0">
            <b className="text-[0.95rem]">Notifications ON karein</b>
            <small className="text-[0.8rem] leading-[1.3]">Naye offers aur updates turant paayein.</small>
          </div>
          <button className={"go cursor-pointer flex-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" onClick={() => setShowNotify(false)}>Allow</button>
          <button className={"no cursor-pointer flex-none text-[1.3rem] h-[30px] leading-none w-[30px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-label="Close" onClick={() => setShowNotify(false)}>×</button>
        </div>
      </div>
    </>
  );
}

function ImportedSectionKeygen() {
  return (
    <section className="au-box bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[color-mix(in_srgb,var(--card)_86%,transparent)] rounded-[26px] [box-shadow:rgba(0,0,0,0.467)_0px_30px_70px,rgba(255,255,255,0.07)_0px_1px_inset] max-w-[400px] text-center w-full [backdrop-filter:blur(14px)] [border:1px_solid_var(--line)]">
      <div className="au-logo">
        <i>K</i>
      </div>
      <h1 className="text-[1.6rem] tracking-[-0.02em] leading-tight">Keygen</h1>
      <p className="au-sub">Create your account</p>
      <form className="text-left" method="post" onSubmit={(event) => {
        // Design-only demo: no account is created, the form just opens the dashboard.
        event.preventDefault();
        window.location.assign("/");
      }}><label className="text-[0.88rem] font-bold" htmlFor="email">Email</label><div className={"au-in items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--field) h-[48px] overflow-hidden [&:focus-within]:[box-shadow:0_0_0_3px_var(--soft)]"}><span className="flex-none h-full place-items-center w-[44px]"><svg className="ic flex-none h-[18px] align-middle w-[18px]"><use {...({ href: "#i-user" } as any)} /></svg></span><input className="flex-1 h-full min-w-0" id="email" name="email" type="email" required autoComplete="email" placeholder="you@gmail.com" defaultValue="" /></div><label className="text-[0.88rem] font-bold" htmlFor="password">Password</label><div className={"au-in items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--field) h-[48px] overflow-hidden [&:focus-within]:[box-shadow:0_0_0_3px_var(--soft)]"}><span className="flex-none h-full place-items-center w-[44px]"><svg className="ic flex-none h-[18px] align-middle w-[18px]"><use {...({ href: "#i-lock" } as any)} /></svg></span><input className="flex-1 h-full min-w-0" id="password" name="password" type="password" required minLength={6} autoComplete="new-password" placeholder="Min 6 characters" /><button className={"au-eye cursor-pointer flex-none h-full place-items-center w-[44px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-label="Show password"><svg className="ic flex-none h-[18px] align-middle w-[18px]"><use {...({ href: "#i-eye" } as any)} /></svg></button></div><label className="text-[0.88rem] font-bold" htmlFor="confirm">Confirm password</label><div className={"au-in items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--field) h-[48px] overflow-hidden [&:focus-within]:[box-shadow:0_0_0_3px_var(--soft)]"}><span className="flex-none h-full place-items-center w-[44px]"><svg className="ic flex-none h-[18px] align-middle w-[18px]"><use {...({ href: "#i-lock" } as any)} /></svg></span><input className="flex-1 h-full min-w-0" id="confirm" name="confirm" type="password" required minLength={6} autoComplete="new-password" placeholder="Re-type password" /><button className={"au-eye cursor-pointer flex-none h-full place-items-center w-[44px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} type="button" aria-label="Show password"><svg className="ic flex-none h-[18px] align-middle w-[18px]"><use {...({ href: "#i-eye" } as any)} /></svg></button></div><label className="text-[0.88rem] font-bold" htmlFor="referral">Referral code (optional)</label><div className={"au-in items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--field) h-[48px] overflow-hidden [&:focus-within]:[box-shadow:0_0_0_3px_var(--soft)]"}><span className="flex-none h-full place-items-center w-[44px]"><svg className="ic flex-none h-[18px] align-middle w-[18px]"><use {...({ href: "#i-gift" } as any)} /></svg></span><input className="flex-1 h-full min-w-0" id="referral" name="referral" type="text" maxLength={20} autoComplete="off" autoCapitalize="characters" placeholder="Enter code if you have one" defaultValue="" /></div><button className={"au-go [box-shadow:0_10px_30px_color-mix(in_srgb,var(--p)_35%,transparent)] cursor-pointer h-[50px] tracking-[0.04em] uppercase w-full [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"}>Create account</button></form>
      <div className="au-or items-center text-[0.8rem] gap-[12px]">
        <span>or</span>
      </div>
      <a className={"au-google items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[12px] font-bold gap-[10px] h-[46px] justify-center no-underline [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} href="/"><svg className="h-[19px] w-[19px]" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36a12 12 0 1 1 7.9-21l5.7-5.7A20 20 0 1 0 24 44c11 0 20-9 20-20 0-1.3-.1-2.4-.4-3.5z" /><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8A12 12 0 0 1 31.9 15l5.7-5.7A20 20 0 0 0 6.3 14.7z" /><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.5 5C9.5 39.6 16.2 44 24 44z" /><path fill="#1976D2" d="M43.6 20.5H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" /></svg>Continue with Google</a>
      <p className="au-alt">Already have an account? <a className={"font-bold underline underline-offset-3 [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} href="/login">Sign in</a> · <a className={"font-bold underline underline-offset-3 [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--p) [&:focus-visible]:outline-offset-2"} href="/forgot">Forgot password?</a></p>
      <div className="au-foot items-center text-[0.8rem] gap-[12px]">Keygen</div>
    </section>
  );
}
