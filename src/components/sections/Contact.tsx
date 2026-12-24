"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, ExternalLink, CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";
import { VOVALYX_LINKS } from "@/data/vovalyx";

const TARGET_EMAIL = "vvinod95792@gmail.com";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string>(`mailto:${TARGET_EMAIL}`);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const honey = String(formData.get("_honey") || "").trim();

    if (honey) {
      setStatus("idle");
      return;
    }

    const fallbackUrl = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
      `New Portfolio Message from ${name}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;
    setMailtoHref(fallbackUrl);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `New Portfolio Message from ${name}`,
          _captcha: "false",
          _template: "table",
        }),
      });

      const data = await response.json().catch(() => null);
      const isSuccess =
        response.ok &&
        data &&
        (data.success === true || data.success === "true");

      if (isSuccess) {
        setStatus("success");
        setFeedback(`Message delivered to ${TARGET_EMAIL}.`);
        form.reset();
        setTimeout(() => {
          setStatus("idle");
          setFeedback(null);
        }, 6000);
      } else {
        setStatus("error");
        const serverMsg =
          data && typeof data.message === "string" ? data.message : "";
        if (serverMsg.toLowerCase().includes("activat")) {
          setFeedback(
            `FormSubmit needs 1-time activation: check ${TARGET_EMAIL} (including Spam) and click "Activate Form", or send via your email app below.`
          );
        } else {
          setFeedback(
            serverMsg ||
              "Could not deliver automatically right now. You can send your message directly via your email app below."
          );
        }
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Network blocked the direct form request. Click below to send directly via your email app."
      );
    }
  };

  return (
    <section id="contact" className="py-32 relative bg-transparent overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start">
          
          {/* Left Column: Sticky Header */}
          <div className="lg:col-span-5 sticky-header pt-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <span className="text-white/60 text-xs font-bold tracking-[0.2em] uppercase mb-8 block">
                05 // CONTACT
              </span>
              
              <h2 className="text-5xl md:text-6xl lg:text-[72px] font-black tracking-tighter leading-[1.05] mb-8 drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]" style={{ fontFamily: "var(--font-playfair)" }}>
                <span className="text-white block">Let's build</span>
                <span className="text-white/45 block">together.</span>
              </h2>
              
              <div className="flex gap-6 max-w-sm mt-12 mb-12">
                <div className="mt-1.5 shrink-0 flex items-center justify-center w-6 h-6 rounded-full border border-white/30 relative">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p className="text-base text-white/75 leading-relaxed font-medium">
                  Have an idea, product, or technology problem? Let's talk. Always open to discussing new opportunities.
                </p>
              </div>

              <a href="mailto:vvinod95792@gmail.com" className="flex items-center gap-4 text-white hover:opacity-80 transition-opacity group w-fit">
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Mail size={20} />
                </div>
                <span className="font-semibold text-lg">vvinod95792@gmail.com</span>
              </a>

              <div className="flex gap-4 mt-8">
                <a href="https://github.com/vinodpatel" target="_blank" className="p-3 rounded-xl bg-white/10 border border-white/15 text-white/75 hover:text-white hover:bg-white/20 transition-colors">
                  <ExternalLink size={20} />
                </a>
              </div>

              <p className="mt-10 text-base text-white/75 font-medium">
                Need a team, not just me?{" "}
                <a
                  href={VOVALYX_LINKS.contact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white transition-colors"
                >
                  Send a brief to Vovalyx
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </p>
            </motion.div>
          </div>

          {/* Right Column: Form Card */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="bg-white/85 backdrop-blur-xl rounded-[24px] p-8 md:p-12 border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
            >
              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Honeypot field to reduce bot spam */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-black/70">Name</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      required
                      placeholder="John Doe"
                      className="w-full bg-black/[0.03] border border-black/10 rounded-xl px-4 py-3.5 text-black placeholder:text-black/30 focus:outline-none focus:border-black/30 focus:bg-white transition-all disabled:opacity-50"
                      disabled={status === "loading"}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-black/70">Email</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      required
                      placeholder="john@example.com"
                      className="w-full bg-black/[0.03] border border-black/10 rounded-xl px-4 py-3.5 text-black placeholder:text-black/30 focus:outline-none focus:border-black/30 focus:bg-white transition-all disabled:opacity-50"
                      disabled={status === "loading"}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-black/70">Message</label>
                  <textarea 
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about your project..."
                    className="w-full bg-black/[0.03] border border-black/10 rounded-xl px-4 py-3.5 text-black placeholder:text-black/30 focus:outline-none focus:border-black/30 focus:bg-white transition-all resize-none disabled:opacity-50"
                    disabled={status === "loading"}
                  />
                </div>

                <button 
                  type="submit"
                  disabled={status === "loading" || status === "success"}
                  className={`w-full py-4 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all group ${
                    status === "success" 
                      ? "bg-green-600 hover:bg-green-700" 
                      : status === "error"
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-black hover:bg-black/80"
                  }`}
                >
                  {status === "loading" && (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  )}
                  {status === "success" && (
                    <>
                      Message Sent!
                      <CheckCircle2 size={18} />
                    </>
                  )}
                  {status === "error" && (
                    <>
                      Error sending message. Try again?
                      <AlertCircle size={18} />
                    </>
                  )}
                  {status === "idle" && (
                    <>
                      Send Message
                      <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>

                {feedback && (
                  <div
                    className={`rounded-xl px-4 py-3 text-sm font-medium flex flex-col gap-3 ${
                      status === "success"
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-red-50 text-red-800 border border-red-200"
                    }`}
                  >
                    <p>{feedback}</p>
                    {status === "error" && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-black/80 transition-colors w-fit"
                      >
                        <Mail size={14} />
                        Open in Email App ({TARGET_EMAIL})
                      </a>
                    )}
                  </div>
                )}
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
