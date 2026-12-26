import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Loader2, X } from "lucide-react";
import { EASE } from "@/lib/scroll";

export const SUPPORT_EMAIL = "Staurosco770@gmail.com";
const ENDPOINT = `https://formsubmit.co/ajax/${SUPPORT_EMAIL}`;

export const SOCIALS = [
  { label: "Instagram", handle: "@stauros_co", href: "https://www.instagram.com/stauros_co/" },
  { label: "TikTok", handle: "@stauros.co", href: "https://www.tiktok.com/@stauros.co" },
  { label: "YouTube", handle: "@staurosco", href: "https://www.youtube.com/@staurosco" },
  { label: "Facebook", handle: "STAUROS CO.", href: "https://www.facebook.com/profile.php?id=61597826050447" },
];

const Heading = ({ n, children }) => (
  <p className="font-mono-s text-xs tracking-[0.3em] text-[#8C8C8C] mb-4">{n} — {children}</p>
);

const inputCls = "w-full bg-[#0D0D0D] border border-[#262626] px-4 py-3 text-sm text-[#F2EFE9] placeholder:text-[#8C8C8C] outline-none transition-colors duration-300 focus:border-[#F2EFE9]";

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, _subject: "New STAUROS CO. Support Message" }),
      });
      const data = await res.json().catch(() => ({}));
      setStatus(res.ok && String(data?.success) !== "false" ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div data-testid="support-form-success" className="border border-[#262626] bg-[#0D0D0D] p-6 flex items-start gap-3">
        <Check className="w-5 h-5 mt-0.5 shrink-0" />
        <p className="text-sm sm:text-base">Message sent! We'll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form data-testid="support-form" onSubmit={submit} className="space-y-3">
      <input type="hidden" name="_subject" value="New STAUROS CO. Support Message" />
      <div className="grid sm:grid-cols-2 gap-3">
        <input data-testid="support-name-input" required name="name" placeholder="Name" value={form.name} onChange={set("name")} className={inputCls} />
        <input data-testid="support-email-input" required type="email" name="email" placeholder="Email" value={form.email} onChange={set("email")} className={inputCls} />
      </div>
      <textarea data-testid="support-message-input" required name="message" rows={4} placeholder="Message / Order Details" value={form.message} onChange={set("message")} className={`${inputCls} resize-none`} />
      <button data-testid="support-send-button" type="submit" disabled={status === "sending"} className="w-full flex items-center justify-center gap-2 bg-[#F2EFE9] text-[#0D0D0D] border border-[#F2EFE9] py-4 text-xs font-semibold tracking-[0.3em] transition-colors duration-300 hover:bg-transparent hover:text-[#F2EFE9] disabled:opacity-70 disabled:pointer-events-none">
        {status === "sending" ? <><Loader2 className="w-4 h-4 animate-spin" /> SENDING…</> : "SEND MESSAGE"}
      </button>
      {status === "error" && (
        <p data-testid="support-form-error" className="text-sm text-[#F2EFE9]/85 border-l border-[#F2EFE9] pl-3">
          Couldn't send right now. Please email us directly or send a DM on our socials below.
        </p>
      )}
    </form>
  );
};

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
};

const CopyEmail = () => {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);
  const copy = async () => { await copyText(SUPPORT_EMAIL); setCopied(true); };
  return (
    <div className="flex flex-col sm:flex-row border border-[#262626] bg-[#0D0D0D]">
      <a data-testid="support-email-address" href={`mailto:${SUPPORT_EMAIL}`} className="flex-1 px-4 py-3.5 text-sm sm:text-base break-all hover:underline underline-offset-4">{SUPPORT_EMAIL}</a>
      <button data-testid="support-copy-email-button" onClick={copy} className={`sm:w-40 border-t sm:border-t-0 sm:border-l border-[#262626] px-4 py-3.5 text-xs font-semibold tracking-[0.25em] transition-colors duration-300 ${copied ? "bg-[#F2EFE9] text-[#0D0D0D]" : "hover:bg-[#161616]"}`}>
        {copied ? "COPIED ✓" : "COPY EMAIL"}
      </button>
    </div>
  );
};

const Socials = () => (
  <div className="grid grid-cols-2 gap-2">
    {SOCIALS.map((s) => (
      <a key={s.label} data-testid={`support-social-${s.label.toLowerCase()}`} href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border border-[#262626] px-4 py-3 transition-colors duration-300 hover:border-[#F2EFE9]">
        <span>
          <span className="block text-xs font-semibold tracking-[0.25em] uppercase">{s.label}</span>
          <span className="block font-mono-s text-xs text-[#8C8C8C] mt-1">{s.handle}</span>
        </span>
        <ArrowUpRight className="w-4 h-4 text-[#8C8C8C] transition-transform duration-500 group-hover:rotate-45 group-hover:text-[#F2EFE9]" />
      </a>
    ))}
  </div>
);

export const SupportModal = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div data-testid="support-modal" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div data-testid="support-modal-backdrop" className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="support-title" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ duration: 0.6, ease: EASE }} className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#111] border border-[#262626] p-6 sm:p-10">
            <button data-testid="support-modal-close" onClick={onClose} className="absolute right-3 top-3 border border-[#262626] bg-[#0D0D0D] p-2 hover:border-[#F2EFE9]" aria-label="Close"><X className="w-4 h-4" /></button>
            <h2 id="support-title" className="font-display font-bold text-2xl sm:text-3xl pr-10">SUPPORT & CONTACT</h2>
            <p className="mt-3 text-sm sm:text-base text-[#F2EFE9]/80 leading-relaxed max-w-lg">
              Questions about sizing, orders, or Drop 01? Reach out anytime—we typically reply within 24 hours.
            </p>
            <div className="mt-8 space-y-8">
              <section><Heading n="01">Send a message · No account needed</Heading><ContactForm /></section>
              <section><Heading n="02">Email us</Heading><CopyEmail /></section>
              <section><Heading n="03">Socials & DMs</Heading><Socials /></section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

