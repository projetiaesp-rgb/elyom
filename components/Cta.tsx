"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Cta() {
  return (
    <section
      style={{
        padding: "150px 40px",
        background: "linear-gradient(180deg,#090909,#050505)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{
          maxWidth: 1200,
          margin: "auto",
          borderRadius: 40,
          padding: "90px 70px",
          background:
            "linear-gradient(135deg,#111,#1a1407)",
          border: "1px solid rgba(212,160,23,.25)",
          textAlign: "center",
          boxShadow: "0 0 80px rgba(212,160,23,.10)",
        }}
      >
        <h2
          style={{
            fontSize: 64,
            fontWeight: 900,
            marginBottom: 25,
          }}
        >
          Et si ELYOM devenait
          <br />
          votre meilleur employé ?
        </h2>

        <p
          style={{
            color: "#bdbdbd",
            fontSize: 22,
            maxWidth: 760,
            margin: "0 auto 50px",
            lineHeight: 1.8,
          }}
        >
          Découvrez comment ELYOM peut automatiser votre entreprise,
          réduire votre charge de travail et vous faire gagner
          plusieurs heures chaque semaine.
        </p>

        <motion.button
          whileHover={{
            scale: 1.05,
            y: -4,
          }}
          whileTap={{
            scale: .98,
          }}
          style={{
            background: "#d4a017",
            color: "#111",
            border: "none",
            padding: "22px 42px",
            borderRadius: 16,
            fontSize: 20,
            fontWeight: 800,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            boxShadow: "0 0 40px rgba(212,160,23,.35)",
          }}
        >
          Réserver une démonstration

          <ArrowRight size={22} />
        </motion.button>
      </motion.div>
    </section>
  );
}