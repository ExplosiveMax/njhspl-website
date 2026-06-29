"use client";

import { FormEvent, useState } from "react";
import { Mail } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { contactEmail } from "@/lib/content";

export default function ContactPage() {
  const [form, setForm] = useState({
    position: "",
    school: "",
    email: "",
    message: ""
  });

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent("NJHSPL Founding School Interest");
    const body = encodeURIComponent(
      [
        `Position: ${form.position}`,
        `School: ${form.school}`,
        `Email: ${form.email}`,
        "",
        "Message:",
        form.message
      ].join("\n")
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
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
              The form opens a prefilled email draft. No account, login, or
              registration portal is required for the first version.
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="mt-6 inline-flex rounded-md bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              {contactEmail}
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-navy-950">
                Position
                <input
                  required
                  value={form.position}
                  onChange={(event) => updateField("position", event.target.value)}
                  className="rounded-md border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-forest-700 focus:ring-4 focus:ring-forest-100"
                  placeholder="Athletic Director"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-navy-950">
                School
                <input
                  required
                  value={form.school}
                  onChange={(event) => updateField("school", event.target.value)}
                  className="rounded-md border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-forest-700 focus:ring-4 focus:ring-forest-100"
                  placeholder="Livingston High School"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-navy-950 sm:col-span-2">
                Email
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  className="rounded-md border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-forest-700 focus:ring-4 focus:ring-forest-100"
                  placeholder="name@school.org"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-navy-950 sm:col-span-2">
                Message
                <textarea
                  required
                  rows={7}
                  value={form.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  className="resize-none rounded-md border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-forest-700 focus:ring-4 focus:ring-forest-100"
                  placeholder="Tell us about your school's interest in becoming a founding member."
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex rounded-md bg-forest-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-forest-800"
            >
              Open Email Draft
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
