"use client";

import { useState, type FormEvent } from "react";
import { buildWhatsAppUrl, CONTACT_EMAIL } from "@/lib/contact";

const inputClass = "mt-2 w-full rounded-xl border border-[#cbd9cc] bg-white px-4 py-3 text-[#20382e] outline-none focus:border-[#28654b] focus:ring-2 focus:ring-[#8db8a2]";

export function AgencyEnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("/api/agency-enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(data)) });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch { setStatus("error"); }
  }
  return <form onSubmit={submit} className="space-y-5 rounded-2xl border border-[#dce5da] bg-white p-6 shadow-sm sm:p-8">
    <div><h2 className="font-serif text-3xl font-semibold">Tell us about your clients</h2><p className="mt-2 text-sm leading-6 text-[#5d6b61]">Share your requirements and we will discuss availability and a tailored proposal.</p></div>
    <div className="grid gap-5 sm:grid-cols-2"><label className="text-sm font-semibold">Your name <span aria-hidden="true">*</span><input name="name" required maxLength={120} autoComplete="name" className={inputClass} /></label><label className="text-sm font-semibold">Agency name <span aria-hidden="true">*</span><input name="agency" required maxLength={150} autoComplete="organization" className={inputClass} /></label></div>
    <div className="grid gap-5 sm:grid-cols-2"><label className="text-sm font-semibold">Business email <span aria-hidden="true">*</span><input type="email" name="email" required maxLength={254} autoComplete="email" className={inputClass} /></label><label className="text-sm font-semibold">WhatsApp number <span className="font-normal">(optional)</span><input name="whatsapp" type="tel" maxLength={20} pattern="[+0-9 ()-]{7,20}" autoComplete="tel" className={inputClass} /></label></div>
    <label className="block text-sm font-semibold">Country or market <span aria-hidden="true">*</span><input name="market" required maxLength={100} placeholder="e.g. Kuwait, UAE or Saudi Arabia" className={inputClass} /></label>
    <label className="block text-sm font-semibold">What do you need? <span aria-hidden="true">*</span><textarea name="message" required minLength={10} maxLength={1800} rows={5} placeholder="Dates, number of travelers, services and any special requirements" className={inputClass} /></label>
    <p className="text-xs leading-5 text-[#5d6b61]">We use these details to respond to your partnership enquiry.</p>
    <button disabled={status === "sending"} type="submit" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#e7b52c] px-7 font-semibold text-[#203327] disabled:opacity-60">{status === "sending" ? "Sending…" : "Send partnership enquiry"}</button>
    <div aria-live="polite" className="text-sm">{status === "success" && <p className="text-[#1d6845]">Thank you. Your enquiry was sent; we will reply using your contact details.</p>}{status === "error" && <p className="text-[#9a3428]">We could not send your enquiry. Please <a className="underline" href={buildWhatsAppUrl("Hello, I would like to discuss a GCC travel agency partnership.")}>contact us on WhatsApp</a> or email <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>}</div>
  </form>;
}
