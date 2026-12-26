"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, MapPin } from "lucide-react";
import { submitContactApi } from "@/lib/api/intake";
import { fetchSiteContentApi } from "@/lib/api/admin";
import { CONTACT_DEFAULTS, resolveContent } from "@/lib/content/siteContent";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [content, setContent] = useState(CONTACT_DEFAULTS);
  useEffect(() => {
    let active = true;
    fetchSiteContentApi()
      .then((map) => { if (active) setContent(resolveContent(CONTACT_DEFAULTS, map["contact.page"])); })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await submitContactApi({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not send message. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen px-3 pb-3 pt-[92px] sm:px-5 sm:pb-5 sm:pt-[104px]">
      <div className="lens-panel lens-panel-light mx-auto w-full max-w-5xl space-y-12 px-6 py-12 sm:px-10 sm:py-16">

        <div className="space-y-4 max-w-2xl">
          <span className="lens-eyebrow">{content.eyebrow}</span>
          <h1 className="heading-hero text-tsl-white">
            {content.headlineLead} <span className="lens-serif lens-highlight">{content.headlineHighlight}</span>
          </h1>
          <p className="text-tsl-white-soft text-lg font-sans">
            {content.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          <div className="lg:col-span-5 space-y-6">
            <div className="surface-card p-6 sm:p-8 space-y-6 border border-tsl-dark-grey">
              <div className="space-y-2">
                <h2 className="font-display text-xl font-bold text-tsl-white">
                  Editorial tip line
                </h2>
                <p className="text-xs text-tsl-grey font-sans leading-relaxed">
                  Have an unreleased product drop or confidential ecosystem development?
                </p>
                <a href={`mailto:${content.editorialEmail}`} className="inline-flex min-h-11 items-center break-all text-sm font-sans text-tsl-blue pt-1 hover:underline">
                  {content.editorialEmail}
                </a>
              </div>

              <div className="pt-4 border-t border-tsl-dark-grey/60 space-y-2">
                <h2 className="font-display text-xl font-bold text-tsl-white">
                  Partnerships & syndicates
                </h2>
                <p className="text-xs text-tsl-grey font-sans leading-relaxed">
                  For venture syndicates, accelerators, and university engineering labs looking to integrate with our builder database.
                </p>
                <a href={`mailto:${content.partnershipsEmail}`} className="inline-flex min-h-11 items-center break-all text-sm font-sans text-tsl-blue pt-1 hover:underline">
                  {content.partnershipsEmail}
                </a>
              </div>

              <div className="pt-4 border-t border-tsl-dark-grey/60 space-y-2">
                <div className="flex items-center space-x-2 text-xs font-sans text-tsl-grey">
                  <MapPin className="w-3.5 h-3.5 text-tsl-blue" />
                  <span>Regional hubs</span>
                </div>
                <div className="text-xs text-tsl-white-soft font-sans space-y-1">
                  <div>• Lagos: Victoria Island</div>
                  <div>• Nairobi: Kilimani</div>
                  <div>• Accra: Airport Residential</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div role="status" className="surface-card p-8 sm:p-10 border border-tsl-blue text-center space-y-6 bg-tsl-surface/60">
                <div className="w-16 h-16 rounded-full bg-tsl-blue/20 border border-tsl-blue text-tsl-blue flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-tsl-white">
                    Message sent
                  </h2>
                  <p className="text-sm text-tsl-white-soft font-sans">
                    Thank you, <span className="text-tsl-blue font-bold">{name}</span>. Our desk has received your note and will reply promptly.
                  </p>
                </div>

                <div className="pt-4 border-t border-tsl-dark-grey/60">
                  <Link
                    href="/"
                    className="inline-flex min-h-11 items-center px-6 py-3.5 bg-tsl-blue text-tsl-black font-display font-bold text-xs tracking-[0.01em] hover:bg-tsl-white transition-colors"
                  >
                    Return home
                  </Link>
                </div>
              </div>
            ) : (
              <div className="surface-card p-6 sm:p-8 border border-tsl-dark-grey space-y-6">
                <h2 className="font-display text-xl font-bold text-tsl-white">
                  Send a direct note
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-sans text-tsl-grey">Your name</label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Samuel Osei"
                      className="w-full min-h-11 bg-tsl-black-soft border border-tsl-grey/40 px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:outline-none focus:border-tsl-blue focus:ring-2 focus:ring-tsl-blue/40 font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-sans text-tsl-grey">Email address</label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="samuel@domain.com"
                      className="w-full min-h-11 bg-tsl-black-soft border border-tsl-grey/40 px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:outline-none focus:border-tsl-blue focus:ring-2 focus:ring-tsl-blue/40 font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-sans text-tsl-grey">Message</label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we assist you or collaborate?"
                      className="w-full min-h-11 bg-tsl-black-soft border border-tsl-grey/40 px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:outline-none focus:border-tsl-blue focus:ring-2 focus:ring-tsl-blue/40 font-sans"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs text-red-400 font-sans">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-tsl-blue text-tsl-black font-display font-bold text-xs tracking-[0.01em] hover:bg-tsl-white transition-colors flex items-center justify-center space-x-2 shadow-[0_18px_40px_-18px_rgba(56,189,248,0.55)] disabled:opacity-60"
                  >
                    <span>{submitting ? "Sending..." : "Send message"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
