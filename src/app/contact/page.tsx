"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, ArrowUpRight, Check } from "lucide-react";
import { profile } from "@/content/profile";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", org: "", message: "" });
  const [sent, setSent] = useState(false);

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSend = () => {
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nOrganisation: ${form.org}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const channels = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: Linkedin, label: "LinkedIn", value: "in/shubhrajyoti-sarkar", href: profile.linkedin },
    { icon: MapPin, label: "Based in", value: profile.location, href: null },
  ];

  const fieldClass =
    "w-full border-b border-line bg-transparent py-3 text-[15px] text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none transition-colors";

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Open to research, planning, and consulting roles."
        intro="I am actively seeking research and planning internships, urban-consulting and GIS roles, and graduate-study opportunities — in India and internationally. The fastest way to reach me is email."
      />

      <section className="py-24 sm:py-28">
        <div className="container-page grid gap-16 lg:grid-cols-12">
          {/* Channels */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow">Direct channels</span>
              <div className="mt-8 border-t border-line">
                {channels.map((c) => {
                  const Inner = (
                    <div className="flex items-center gap-5 py-5">
                      <c.icon className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-label text-muted">{c.label}</p>
                        <p className="mt-0.5 truncate text-[16px] text-ink">{c.value}</p>
                      </div>
                      {c.href && <ArrowUpRight className="ml-auto h-4 w-4 text-muted" />}
                    </div>
                  );
                  return c.href ? (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group block border-b border-line transition-colors hover:bg-paper-2"
                    >
                      {Inner}
                    </a>
                  ) : (
                    <div key={c.label} className="border-b border-line">
                      {Inner}
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 border border-line bg-ink p-8 text-paper">
                <span className="eyebrow text-accent-soft">Currently</span>
                <p className="mt-4 font-serif text-2xl font-light leading-snug">
                  Bachelor of Planning, awaiting final results — GATE 2026 AIR 39.
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-paper/70">
                  Available for full-time, internship, and research engagements.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="border border-line bg-paper p-8 sm:p-10">
                <span className="eyebrow">Send a message</span>
                <h2 className="display-2 mt-4 text-3xl">Let&rsquo;s start a conversation.</h2>

                {sent ? (
                  <div className="mt-8 flex items-start gap-4 border border-accent/30 bg-accent/5 p-6">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <p className="text-[15px] font-medium text-ink">Your email client is opening.</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">
                        If nothing happened, write to me directly at{" "}
                        <a href={`mailto:${profile.email}`} className="link-underline text-accent">
                          {profile.email}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-8 space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label className="font-mono text-[11px] uppercase tracking-label text-muted">Name</label>
                        <input className={fieldClass} value={form.name} onChange={update("name")} placeholder="Your name" />
                      </div>
                      <div>
                        <label className="font-mono text-[11px] uppercase tracking-label text-muted">Email</label>
                        <input type="email" className={fieldClass} value={form.email} onChange={update("email")} placeholder="you@org.com" />
                      </div>
                    </div>
                    <div>
                      <label className="font-mono text-[11px] uppercase tracking-label text-muted">Organisation</label>
                      <input className={fieldClass} value={form.org} onChange={update("org")} placeholder="Firm, university, or studio" />
                    </div>
                    <div>
                      <label className="font-mono text-[11px] uppercase tracking-label text-muted">Message</label>
                      <textarea
                        rows={5}
                        className={`${fieldClass} resize-none`}
                        value={form.message}
                        onChange={update("message")}
                        placeholder="A few words about the role or opportunity…"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleSend}
                      className="group inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-mono text-[11px] uppercase tracking-label text-paper transition-colors hover:bg-accent"
                    >
                      Send message
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
