import { useState } from "react";
import { Arrow } from "./Arrow";

const SERVICES = [
  "Global Sourcing",
  "Procurement",
  "Logistics & Freight",
  "Brokerage",
  "Distribution",
  "Other",
];

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: SERVICES[0],
    message: "",
  });

  const onChange =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    // Basic validation
    if (form.name.trim().length < 2 || form.name.length > 100) return setErrorMsg("Please enter a valid name.") as undefined ?? setStatus("error");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.email.length > 255) {
      setErrorMsg("Please enter a valid email.");
      setStatus("error");
      return;
    }
    if (form.message.trim().length < 5 || form.message.length > 2000) {
      setErrorMsg("Please add a short message.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("https://formsubmit.co/ajax/info@manaclessolutions.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company,
          service_interest: form.service,
          message: form.message,
          _subject: `New enquiry — ${form.service} — ${form.company || form.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || (data && data.success === "false")) {
        throw new Error(data?.message || "Failed to send.");
      }
      setStatus("sent");
      setForm({ name: "", email: "", company: "", service: SERVICES[0], message: "" });
    } catch (err) {
      setErrorMsg(
        "Couldn't send right now. Please email info@manaclessolutions.com directly."
      );
      setStatus("error");
    }
  };

  const inputCls =
    "w-full bg-transparent border-b border-white/25 focus:border-white text-white placeholder:text-white/40 py-4 text-[15px] outline-none transition-colors disabled:opacity-50";

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2 text-left max-w-4xl mx-auto">
      <div>
        <label className="block text-[10px] tracking-[0.3em] uppercase text-white/50 mt-6">Name</label>
        <input required disabled={status === "sending"} value={form.name} onChange={onChange("name")} className={inputCls} placeholder="Your full name" />
      </div>
      <div>
        <label className="block text-[10px] tracking-[0.3em] uppercase text-white/50 mt-6">Email</label>
        <input required type="email" disabled={status === "sending"} value={form.email} onChange={onChange("email")} className={inputCls} placeholder="you@company.com" />
      </div>
      <div>
        <label className="block text-[10px] tracking-[0.3em] uppercase text-white/50 mt-6">Company</label>
        <input disabled={status === "sending"} value={form.company} onChange={onChange("company")} className={inputCls} placeholder="Company name" />
      </div>
      <div>
        <label className="block text-[10px] tracking-[0.3em] uppercase text-white/50 mt-6">Service Interest</label>
        <select disabled={status === "sending"} value={form.service} onChange={onChange("service")} className={`${inputCls} appearance-none cursor-pointer`}>
          {SERVICES.map((s) => (
            <option key={s} value={s} className="bg-navy-deep text-white">{s}</option>
          ))}
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="block text-[10px] tracking-[0.3em] uppercase text-white/50 mt-6">Message</label>
        <textarea
          required
          rows={3}
          disabled={status === "sending"}
          value={form.message}
          onChange={onChange("message")}
          className={`${inputCls} resize-none`}
          placeholder="Tell us about your sourcing or logistics needs"
        />
      </div>
      <div className="md:col-span-2 mt-12 flex items-center justify-between gap-6 flex-wrap">
        <p className={`text-xs tracking-widest uppercase ${status === "error" ? "text-red-300" : status === "sent" ? "text-emerald-300" : "text-white/50"}`}>
          {status === "sending" && "Sending your enquiry…"}
          {status === "sent" && "Thank you — your enquiry has been sent."}
          {status === "error" && (errorMsg || "Something went wrong.")}
          {status === "idle" && "We respond within 24 hours"}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="link-arrow text-white text-sm inline-flex items-center disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Send Enquiry"} <Arrow />
        </button>
      </div>
    </form>
  );
}
