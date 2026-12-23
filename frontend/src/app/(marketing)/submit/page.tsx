"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Send, Building2, BookOpen } from "lucide-react";
import { createSubmissionApi } from "@/lib/api/intake";

type SubmitType = "startup" | "story";

export default function SubmitPage() {
  const [type, setType] = useState<SubmitType>("startup");
  const [title, setTitle] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("AI");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await createSubmissionApi({
        type,
        title: title.trim(),
        submitterName: name.trim(),
        contactEmail: email.trim(),
        category,
        description: description.trim(),
      });
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not submit right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-tsl-black text-tsl-white pt-32 pb-24 px-6 sm:px-10">
      <div className="max-w-2xl mx-auto space-y-12">

        <div className="space-y-4 text-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-tsl-surface border border-tsl-dark-grey text-xs font-mono text-tsl-blue uppercase tracking-widest">
            <Send className="w-3.5 h-3.5" />
            <span>EDITORIAL DESK // DISPATCH</span>
          </div>
          <h1 className="heading-hero text-tsl-white">
            SUBMIT TO THE LENS.
          </h1>
          <p className="text-tsl-white-soft text-base sm:text-lg font-sans">
            Submit your early-stage African startup for radar tracking or pitch an authentic behind-the-scenes building story to our editorial team.
          </p>
        </div>

        {submitted ? (
          <div role="status" className="surface-card p-8 sm:p-10 border border-tsl-blue text-center space-y-6 bg-tsl-surface/60">
            <div className="w-16 h-16 rounded-full bg-tsl-blue/20 border border-tsl-blue text-tsl-blue flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-tsl-white">
                SUBMISSION RECEIVED // IN REVIEW
              </h2>
              <p className="text-sm text-tsl-white-soft font-sans leading-relaxed">
                Thank you for submitting <span className="text-tsl-blue font-bold">{title}</span>. Our research and editorial team reviews incoming dispatches within 48 hours.
              </p>
            </div>

            <div className="pt-4 border-t border-tsl-dark-grey/60 flex justify-center">
              <Link
                href="/discover"
                className="inline-flex min-h-11 items-center px-8 py-3.5 bg-tsl-blue text-tsl-black font-display font-bold text-xs uppercase tracking-widest hover:bg-tsl-white transition-colors"
              >
                RETURN TO DISCOVERY ENGINE
              </Link>
            </div>
          </div>
        ) : (
          <div className="surface-card p-8 sm:p-10 border border-tsl-dark-grey space-y-8">

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setType("startup")}
                aria-pressed={type === "startup"}
                className={`min-h-11 p-4 border flex flex-col sm:flex-row items-center justify-center gap-2 text-center transition-all ${
                  type === "startup"
                    ? "bg-tsl-blue text-tsl-black border-tsl-blue font-bold font-display uppercase tracking-wider text-xs"
                    : "bg-tsl-surface text-tsl-grey border-tsl-dark-grey hover:text-tsl-white text-xs font-mono uppercase"
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>SUBMIT STARTUP</span>
              </button>

              <button
                type="button"
                onClick={() => setType("story")}
                aria-pressed={type === "story"}
                className={`min-h-11 p-4 border flex flex-col sm:flex-row items-center justify-center gap-2 text-center transition-all ${
                  type === "story"
                    ? "bg-tsl-blue text-tsl-black border-tsl-blue font-bold font-display uppercase tracking-wider text-xs"
                    : "bg-tsl-surface text-tsl-grey border-tsl-dark-grey hover:text-tsl-white text-xs font-mono uppercase"
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>PITCH STORY</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="submit-title" className="text-xs font-mono uppercase text-tsl-grey">
                  {type === "startup" ? "STARTUP NAME" : "STORY / ESSAY HEADLINE"}
                </label>
                <input
                  id="submit-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={type === "startup" ? "e.g. SolarGrid Africa" : "e.g. How We Acquired Our First 1,000 Offline Merchants"}
                  className="w-full min-h-11 bg-tsl-black-soft border border-tsl-grey/40 px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:outline-none focus:border-tsl-blue focus:ring-2 focus:ring-tsl-blue/40 font-sans"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="submit-name" className="text-xs font-mono uppercase text-tsl-grey">
                    YOUR NAME & ROLE
                  </label>
                  <input
                    id="submit-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Fatima Diallo (Co-founder)"
                    className="w-full min-h-11 bg-tsl-black-soft border border-tsl-grey/40 px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:outline-none focus:border-tsl-blue focus:ring-2 focus:ring-tsl-blue/40 font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="submit-email" className="text-xs font-mono uppercase text-tsl-grey">
                    CONTACT EMAIL
                  </label>
                  <input
                    id="submit-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="fatima@domain.com"
                    className="w-full min-h-11 bg-tsl-black-soft border border-tsl-grey/40 px-4 py-3 text-base sm:text-sm text-tsl-white placeholder:text-tsl-grey focus:outline-none focus:border-tsl-blue focus:ring-2 focus:ring-tsl-blue/40 font-sans"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="submit-category" className="text-xs font-mono uppercase text-tsl-grey">
                  PRIMARY SECTOR
                </label>
                <select
                  id="submit-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full min-h-11 bg-tsl-black-soft border border-tsl-grey/40 px-4 py-3 text-base sm:text-sm text-tsl-white focus:outline-none focus:border-tsl-blue focus:ring-2 focus:ring-tsl-blue/40 font-sans"
                >
                  <option value="AI">AI & Machine Learning</option>
                  <option value="Fintech">Fintech & Payments</option>
                  <option value="Health">HealthTech & Diagnostics</option>
                  <option value="Agriculture">AgriTech & Supply Chain</option>
                  <option value="Climate">ClimateTech & Clean Energy</option>
                  <option value="EdTech">EdTech & Digital Skills</option>
                  <option value="Other">Other Category</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="submit-description" className="text-xs font-mono uppercase text-tsl-grey">
                  {type === "startup" ? "WHAT ARE YOU BUILDING & WHY?" : "SUMMARY OF THE STORY / LESSON"}
                </label>
                <textarea
                  id="submit-description"
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide context, problem statement, key metrics, and what makes your approach unique..."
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
                className="w-full py-4 bg-tsl-blue text-tsl-black font-display font-bold text-xs uppercase tracking-widest hover:bg-tsl-white transition-colors flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(0,212,255,0.3)] disabled:opacity-60"
              >
                <span>{submitting ? "TRANSMITTING..." : "TRANSMIT DISPATCH TO EDITORS"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
