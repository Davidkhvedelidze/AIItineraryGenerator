"use client";

import { useEffect, useRef } from "react";

export function TripadvisorReviews() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;
    const script = document.createElement("script");
    script.src = "https://elfsightcdn.com/platform.js";
    script.async = true;
    container.current.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <div ref={container} className="container max-w-6xl py-8 sm:py-12">
      <style>
        {
          ".eapps-widget-toolbar { display: none !important; } .reviews-overlay { display: none; } .reviews-widget:has(.eapps-widget) .reviews-overlay { display: block; }"
        }
      </style>
      <div className="reviews-widget relative">
        <div className="elfsight-app-39f48d9f-4f59-4aac-bd7d-93ee0a0fb175" />
        <div
          aria-hidden="true"
          className="reviews-overlay absolute bottom-0 left-1/2 z-50 h-11 w-72 max-w-full -translate-x-1/2 bg-[#fffdf8]"
        />
      </div>
    </div>
  );
}
