"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const SESSION_KEY = "mfb_sid";
const VISITOR_KEY = "mfb_vid";
const SESSION_TTL_MS = 30 * 60 * 1000;

function rid() {
  return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function getOrCreateSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (raw) {
      const { id, t } = JSON.parse(raw);
      if (Date.now() - t < SESSION_TTL_MS) {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify({ id, t: Date.now() }));
        return id;
      }
    }
  } catch {}
  const id = rid();
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ id, t: Date.now() }));
  return id;
}

function getOrCreateVisitor() {
  let v = localStorage.getItem(VISITOR_KEY);
  if (!v) {
    v = rid();
    localStorage.setItem(VISITOR_KEY, v);
  }
  return v;
}

function send(payload: object) {
  try {
    const data = JSON.stringify(payload);
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/track", new Blob([data], { type: "application/json" }));
    } else {
      fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: data, keepalive: true });
    }
  } catch {}
}

export default function Tracker() {
  const pathname = usePathname();
  const enterRef = useRef<number>(Date.now());
  const maxScrollRef = useRef<number>(0);

  // Listen to scroll
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = (h.scrollTop + window.innerHeight) / h.scrollHeight;
      const depth = Math.min(100, Math.round(scrolled * 100));
      if (depth > maxScrollRef.current) maxScrollRef.current = depth;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track route changes
  useEffect(() => {
    if (typeof window === "undefined") return;
    const sessionId = getOrCreateSession();
    const visitorId = getOrCreateVisitor();

    // page_view immediately
    send({
      sessionId,
      visitorId,
      events: [
        {
          type: "page_view",
          path: pathname,
          referrer: document.referrer || undefined,
          at: Date.now(),
        },
      ],
    });
    enterRef.current = Date.now();
    maxScrollRef.current = 0;

    // page_leave when leaving
    const leave = () => {
      const timeSpentMs = Date.now() - enterRef.current;
      send({
        sessionId,
        visitorId,
        events: [
          {
            type: "page_leave",
            path: pathname,
            timeSpentMs,
            scrollDepth: maxScrollRef.current,
            at: Date.now(),
          },
        ],
      });
    };
    window.addEventListener("beforeunload", leave);
    return () => {
      leave();
      window.removeEventListener("beforeunload", leave);
    };
  }, [pathname]);

  // Auto-track clicks on data-track elements
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const trackable = target.closest("[data-track]") as HTMLElement | null;
      if (!trackable) return;
      const sessionId = getOrCreateSession();
      const visitorId = getOrCreateVisitor();
      send({
        sessionId,
        visitorId,
        events: [
          {
            type: "click",
            path: window.location.pathname,
            target: trackable.dataset.track,
            at: Date.now(),
          },
        ],
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
