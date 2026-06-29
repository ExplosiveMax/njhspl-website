"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { PageHero } from "@/components/page-hero";

const formspreeEndpoint = "https://formspree.io/f/mnjkzqvp";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    organization: "",
    role: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    if (status === "error") {
      setStatus("idle");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: form.name,
          school_or_organization: form.organization,
          role_or_position: form.role,
          email: form.email,
          message: form.message
        })
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }
    } catch {
      setStatus("error");
      return;
    }

    setForm({
      name: "",
      organization: "",
      role: "",
      email: "",
      message: ""
    });
    setStatus("success");
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a conversation about League participation."
        description="Schools, athletic departments, advisors, and student leaders can use this form to contact the New Jersey High School Pickleball League."
      />

      <section className="bg-white py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-md border border-slate-200 bg-slate-50 p-6">
            <Mail className="text-forest-700" size={28} aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-semibold text-navy-950">
              League contact
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Contact the league through the form below.
            </p>
            <p className="mt-5 leading-7 text-slate-600">
              Athletic departments, school advisors, and student leaders can use
              this page to ask about founding membership, pilot events, and
              League resources.
            </p>
          </div>

          <div className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
            {status === "success" ? (
              <div
                className="rounded-md border border-forest-100 bg-forest-50 p-6"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2
                  className="text-forest-700"
                  size={32}
                  aria-hidden="true"
                />
                <h2 className="mt-5 text-2xl font-semibold text-navy-950">
                  Thank you.
                </h2>
                <p className="mt-3 leading-7 text-slate-700">
                  Thank you. Your message has been received, and we will respond
                  as soon as possible.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-navy-950 transition hover:border-navy-800 hover:bg-slate-50"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label
                    htmlFor="name"
                    className="grid gap-2 text-sm font-semibold text-navy-950"
                  >
                    Name
                    <input
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) => updateField("name", event.target.value)}
                      className="rounded-md border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-forest-700 focus:ring-4 focus:ring-forest-100"
                      placeholder="Your name"
                    />
                  </label>
                  <label
                    htmlFor="organization"
                    className="grid gap-2 text-sm font-semibold text-navy-950"
                  >
                    School or Organization
                    <input
                      id="organization"
                      name="school_or_organization"
                      required
                      autoComplete="organization"
                      value={form.organization}
                      onChange={(event) =>
                        updateField("organization", event.target.value)
                      }
                      className="rounded-md border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-forest-700 focus:ring-4 focus:ring-forest-100"
                      placeholder="Livingston High School"
                    />
                  </label>
                  <label
                    htmlFor="role"
                    className="grid gap-2 text-sm font-semibold text-navy-950"
                  >
                    Role / Position
                    <input
                      id="role"
                      name="role_or_position"
                      required
                      autoComplete="organization-title"
                      value={form.role}
                      onChange={(event) => updateField("role", event.target.value)}
                      className="rounded-md border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-forest-700 focus:ring-4 focus:ring-forest-100"
                      placeholder="Athletic Director"
                    />
                  </label>
                  <label
                    htmlFor="email"
                    className="grid gap-2 text-sm font-semibold text-navy-950"
                  >
                    Email
                    <input
                      id="email"
                      name="email"
                      required
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) => updateField("email", event.target.value)}
                      className="rounded-md border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-forest-700 focus:ring-4 focus:ring-forest-100"
                      placeholder="name@school.org"
                    />
                  </label>
                  <label
                    htmlFor="message"
                    className="grid gap-2 text-sm font-semibold text-navy-950 sm:col-span-2"
                  >
                    Message
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={7}
                      value={form.message}
                      onChange={(event) =>
                        updateField("message", event.target.value)
                      }
                      className="resize-none rounded-md border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-forest-700 focus:ring-4 focus:ring-forest-100"
                      placeholder="Tell us about your school's interest in becoming a founding member."
                    />
                  </label>
                </div>
                {status === "error" ? (
                  <p className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                    Something went wrong. Please check the form and try again.
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-forest-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-forest-800 disabled:cursor-not-allowed disabled:bg-slate-400"
                >
                  <Send size={16} aria-hidden="true" />
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
