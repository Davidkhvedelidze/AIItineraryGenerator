"use client";

import type { ComponentProps } from "react";
import { trackEvent } from "@/lib/analytics";

type Props = ComponentProps<"a"> & { kind: "email" | "phone" };

export function ContactLink({ kind, ...props }: Props) {
  const track = () => trackEvent(kind === "email" ? "email_click" : "phone_click", { click_location: "footer" });
  return <a {...props} onClick={track} onAuxClick={(event) => { if (event.button === 1) track(); }} />;
}
