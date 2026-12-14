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
    <div ref={container} className="container max-w-6xl">
      <style>{".eapps-widget-toolbar { display: none !important; }"}</style>
      <div className="elfsight-app-39f48d9f-4f59-4aac-bd7d-93ee0a0fb175" />
    </div>
  );
}
