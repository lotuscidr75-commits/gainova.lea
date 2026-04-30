"use client";

import { motion } from "framer-motion";

const messages = [
  { role: "user", text: "Bonjour, je souhaite un rendez-vous pour une radio du genou." },
  {
    role: "lea",
    text: "Bonjour, je suis Lea. Je qualifie votre demande et je vous oriente vers l'examen adapte avec precision.",
  },
  { role: "user", text: "Parfait, idealement demain matin." },
  {
    role: "lea",
    text: "Creneau confirme a 09h30. Je vous envoie la preparation et le recapitulatif de maniere securisee.",
  },
];

export default function LeaChatDemo() {
  return (
    <div className="rounded-3xl border border-cyan-200/20 bg-white/5 p-4 backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm text-white/80">Assistant Lea - 24/7</p>
        <span className="rounded-full border border-cyan-300/50 bg-cyan-400/10 px-2 py-1 text-xs text-cyan-200">
          En ligne
        </span>
      </div>
      <div className="space-y-3">
        {messages.map((message, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
              message.role === "lea"
                ? "border border-cyan-300/25 bg-cyan-400/10 text-cyan-50"
                : "ml-auto border border-white/20 bg-white/10 text-white"
            }`}
          >
            {message.text}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
