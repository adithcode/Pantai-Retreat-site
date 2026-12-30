"use client";

import { useState } from "react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { villa, whatsappLink } from "@/lib/villa";

const empty = { name: "", checkin: "", checkout: "", adults: "", children: "", message: "" };
const field = "w-full min-h-[48px] px-4 py-2.5 bg-sand-50/50 border border-sand-300 rounded-lg text-base text-ocean-900 focus:outline-none focus:border-gold-400 transition-colors";
const label = "text-xs uppercase tracking-wider text-ocean-600 font-semibold block";
const nice = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Nothing is sent or stored by this website: the button opens WhatsApp with the message written, and the guest presses send.
export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [opened, setOpened] = useState(false);
  const [error, setError] = useState("");
  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError("");
  };
  const link = whatsappLink(
    [
      `Hello Pantai Retreat Villa, I am ${form.name.trim()}. I would like to enquire about a stay.`,
      form.checkin && form.checkout ? `Dates: ${nice(form.checkin)} to ${nice(form.checkout)}` : "",
      form.adults ? `Adults: ${form.adults}` : "",
      form.children.trim() ? `Children's ages: ${form.children.trim()}` : "",
      form.message.trim(),
    ].filter(Boolean).join("\n"),
  );
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.checkout <= form.checkin) {
      setError("Check-out must be after check-in.");
      return;
    }
    window.open(link, "_blank", "noopener");
    setOpened(true);
  };

  return (
    <div className="max-w-2xl mx-auto w-full px-4">
      <form onSubmit={submit} className="bg-white p-6 md:p-10 rounded-3xl border border-sand-200 flex flex-col gap-6">
        <div className="text-center md:text-left">
          <span className="text-xs font-semibold tracking-widest text-gold-600 uppercase">Enquire</span>
          <h3 className="text-3xl font-light text-ocean-900 mt-1 font-serif">Check Your Dates</h3>
          <p className="text-sm text-ocean-600 font-light mt-2">Fill this in and we will write the WhatsApp message for you. You only need to press send.</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className={label}>Your Name</label>
          <input id="name" name="name" required autoComplete="name" value={form.name} onChange={change} className={field} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="checkin" className={label}>Check-in</label>
            <input type="date" id="checkin" name="checkin" required value={form.checkin} onChange={change} className={field} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="checkout" className={label}>Check-out</label>
            <input type="date" id="checkout" name="checkout" required min={form.checkin || undefined} value={form.checkout} onChange={change} className={field} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="adults" className={label}>Adults (13 and above)</label>
            <input type="number" id="adults" name="adults" required min={1} max={16} inputMode="numeric" value={form.adults} onChange={change} className={field} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="children" className={label}>Children&apos;s ages (if any)</label>
            <input id="children" name="children" placeholder="e.g. 8, 4" value={form.children} onChange={change} className={field} />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="message" className={label}>Anything else? (optional)</label>
          <textarea id="message" name="message" rows={3} maxLength={600} placeholder="A birthday, food, pets, visitors..." value={form.message} onChange={change} className={`${field} resize-none`} />
        </div>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button type="submit" className="w-full min-h-[48px] bg-ocean-900 hover:bg-ocean-950 text-white py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer text-xs tracking-widest uppercase font-semibold">
          <WhatsAppIcon /> Continue on WhatsApp
        </button>
        {opened && (
          <p role="status" className="text-sm text-ocean-600 font-light text-center">
            WhatsApp should be open now. Your enquiry reaches us only after you press send there. If it did not open,{" "}
            <a href={link} target="_blank" rel="noopener noreferrer" className="underline text-ocean-900">tap here</a> or call{" "}
            <a href={villa.phone.href} className="underline text-ocean-900">{villa.phone.label}</a>.
          </p>
        )}
      </form>
    </div>
  );
}
