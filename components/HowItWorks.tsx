"use client";

import { motion } from "framer-motion";
import {
  CalendarCheck,
  Cog,
  Bot,
  TrendingUp,
} from "lucide-react";

const steps = [
  {
    icon: CalendarCheck,
    number: "01",
    title: "Réservez une démonstration",
    text: "Un expert analyse votre activité et identifie les tâches que l'IA peut automatiser.",
  },
  {
    icon:  Cog,
    number: "02",
    title: "Configuration d'ELYOM",
    text: "Nous connectons ELYOM à vos outils et adaptons l'intelligence à votre entreprise.",
  },
  {
    icon: Bot,
    number: "03",
    title: "ELYOM travaille",
    text: "Votre nouvel employé IA répond, organise, automatise et travaille 24h/24.",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Vous gagnez du temps",
    text: "Vous développez votre entreprise pendant qu'ELYOM gère les tâches répétitives.",
  },
];

export default function HowItWorks() {
  return (
    <section
      style={{
        background: "#050505",
        padding: "150px 40px",
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "auto",
        }}
      >
        <p
          style={{
            color: "#d4a017",
            textAlign: "center",
            fontWeight: 700,
            letterSpacing: 2,
          }}
        >
          COMMENT ÇA MARCHE
        </p>

        <h2
          style={{
            fontSize: 58,
            textAlign: "center",
            marginTop: 20,
            marginBottom: 100,
          }}
        >
          Votre employé IA en 4 étapes
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 30,
          }}
        >
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.2,
                }}
                style={{
                  position: "relative",
                  background: "#101010",
                  border: "1px solid #222",
                  borderRadius: 30,
                  padding: 40,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 20,
                    right: 25,
                    fontSize: 60,
                    fontWeight: 900,
                    color: "#1d1d1d",
                  }}
                >
                  {step.number}
                </div>

                <div
                  style={{
                    width: 75,
                    height: 75,
                    borderRadius: 20,
                    background: "rgba(212,160,23,.12)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginBottom: 30,
                  }}
                >
                  <Icon
                    size={36}
                    color="#d4a017"
                  />
                </div>

                <h3
                  style={{
                    fontSize: 28,
                    marginBottom: 18,
                  }}
                >
                  {step.title}
                </h3>

                <p
                  style={{
                    color: "#9d9d9d",
                    lineHeight: 1.8,
                  }}
                >
                  {step.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}