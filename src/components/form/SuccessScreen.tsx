"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Check, Mail, MessageCircle } from "lucide-react";

export function SuccessScreen() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-md text-center"
    >
      {/* Check animado */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
        className="mx-auto mb-8 inline-flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-purple-glitter to-highlighter-pink shadow-2xl shadow-highlighter-pink/40"
      >
        <Check size={48} strokeWidth={3} className="text-white" />
      </motion.div>

      <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
        ¡Recibimos tu <span className="brand-gradient-text">información</span>!
      </h2>

      <p className="mb-8 text-lg leading-relaxed text-text-muted">
        Nuestro equipo te contactará por{" "}
        <strong className="text-text-primary">WhatsApp</strong> en las próximas{" "}
        <strong className="text-text-primary">24 horas</strong> para coordinar
        tu diagnóstico estratégico.
      </p>

      <div className="mb-8 space-y-3 rounded-2xl border border-border-subtle bg-bg-secondary p-6 text-left">
        <div className="flex items-start gap-3">
          <Mail
            size={20}
            className="mt-0.5 flex-shrink-0 text-purple-glitter"
          />
          <p className="text-sm text-text-secondary">
            Revisa tu correo (también la carpeta de spam, por si acaso)
          </p>
        </div>
        <div className="flex items-start gap-3">
          <MessageCircle
            size={20}
            className="mt-0.5 flex-shrink-0 text-purple-glitter"
          />
          <p className="text-sm text-text-secondary">
            Recibirás un WhatsApp del equipo de Nexum AI
          </p>
        </div>
        <div className="flex items-start gap-3">
          <Calendar
            size={20}
            className="mt-0.5 flex-shrink-0 text-purple-glitter"
          />
          <p className="text-sm text-text-secondary">
            Coordinaremos el mejor horario para tu llamada de 45 min
          </p>
        </div>
      </div>

      <a
        href="https://nexumai.online"
        className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-primary"
      >
        <ArrowLeft size={16} />
        Volver al sitio principal
      </a>
    </motion.div>
  );
}
