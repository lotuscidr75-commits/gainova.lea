"use client";

import { motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caracteres."),
  email: z.email("Adresse email invalide."),
  projectType: z.string().min(1, "Selectionnez un type de projet."),
  message: z.string().min(10, "Le message doit contenir au moins 10 caracteres."),
});

type FormValues = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(false);
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const values: FormValues = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      projectType: String(formData.get("projectType") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        projectType: fieldErrors.projectType?.[0],
        message: fieldErrors.message?.[0],
      });
      setIsSubmitting(false);
      return;
    }

    setErrors({});
    await new Promise((resolve) => setTimeout(resolve, 450));
    setSent(true);
    setIsSubmitting(false);
    event.currentTarget.reset();
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-cyan-200/20 bg-white/5 p-6 backdrop-blur-xl"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm text-white/70">
            Nom
          </label>
          <input
            id="name"
            name="name"
            required
            className="w-full rounded-xl border border-white/20 bg-black/40 px-4 py-2 text-sm text-white outline-none ring-cyan-300/40 transition focus:ring-2"
          />
          {errors.name ? <p className="mt-1 text-xs text-red-300">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm text-white/70">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-xl border border-white/20 bg-black/40 px-4 py-2 text-sm text-white outline-none ring-cyan-300/40 transition focus:ring-2"
          />
          {errors.email ? <p className="mt-1 text-xs text-red-300">{errors.email}</p> : null}
        </div>
      </div>

      <div>
        <label htmlFor="projectType" className="mb-1 block text-sm text-white/70">
          Type de projet
        </label>
        <select
          id="projectType"
          name="projectType"
          defaultValue=""
          required
          className="w-full rounded-xl border border-white/20 bg-black/40 px-4 py-2 text-sm text-white outline-none ring-cyan-300/40 transition focus:ring-2"
        >
          <option value="" disabled>
            Choisissez une option
          </option>
          <option value="imagerie">IA pour imagerie medicale</option>
          <option value="automation">Automatisation administrative 24/7</option>
          <option value="pilotage">Pilotage projet & data intelligence</option>
        </select>
        {errors.projectType ? <p className="mt-1 text-xs text-red-300">{errors.projectType}</p> : null}
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm text-white/70">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="w-full rounded-xl border border-white/20 bg-black/40 px-4 py-2 text-sm text-white outline-none ring-cyan-300/40 transition focus:ring-2"
        />
        {errors.message ? <p className="mt-1 text-xs text-red-300">{errors.message}</p> : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full border border-violet-300/60 bg-gradient-to-r from-[#22134a] via-[#5b2ca9] to-[#2d8de3] px-6 py-3 font-semibold text-white shadow-[0_0_22px_rgba(122,78,247,0.45)] transition hover:shadow-[0_0_36px_rgba(133,92,255,0.86)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "Verification en cours..." : "Envoyer la demande"}
      </button>
      {sent ? (
        <p className="text-sm text-cyan-200">
          Demande enregistree avec succes. Notre equipe revient vers vous tres rapidement.
        </p>
      ) : null}
    </motion.form>
  );
}
