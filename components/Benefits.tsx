"use client";

import { motion } from "framer-motion";

import {
  Zap,
  Bot,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
export default function Benefits() {
const cards = [
  {
    icon: Zap,
    title: "Gain de temps",
    text: "ELYOM exécute automatiquement les tâches répétitives pour vous faire gagner plusieurs heures chaque semaine.",
  },
  {
    icon: Bot,
    title: "Assistant IA 24h/24",
    text: "Réponses instantanées, automatisation, organisation et suivi client sans interruption.",
  },
  {
    icon: TrendingUp,
    title: "Développez votre entreprise",
    text: "Concentrez-vous sur votre croissance pendant qu'ELYOM s'occupe du reste.",
  },
  {
    icon: ShieldCheck,
    title: "Sécurité maximale",
    text: "Vos données restent protégées grâce à une infrastructure sécurisée.",
  },
];

  return (
    <section
      style={{
        padding: "120px 40px",
        background: "#090909",
      }}
    >
    <div
        style={{
          maxWidth: "1300px",
          margin: "auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "70px",
          }}
        >
          <span
            style={{
              color: "#d4a017",
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            POURQUOI ELYOM ?
          </span>

          <h2
            style={{
              fontSize: "58px",
              marginTop: "20px",
              marginBottom: "20px",
            }}
          >
            Un employé IA.
            <br />
            Disponible en permanence.
          </h2>

          <p
            style={{
              color: "#999",
              fontSize: "20px",
              maxWidth: "700px",
              margin: "auto",
            }}
          >
            Automatisez votre entreprise sans recruter un salarié
            supplémentaire.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,1fr)",
            gap: "30px",
          }}
        >
      {cards.map((card) => {
  const Icon = card.icon;

  return (
    <motion.div
      key={card.title}
      whileHover={{
        y: -10,
        scale: 1.04,
      }}
      transition={{ duration: 0.25 }}
      style={{
        background: "#111",
        border: "1px solid #222",
        borderRadius: "28px",
        padding: "40px",
        boxShadow: "0 0 40px rgba(212,160,23,.05)",
      }}
    >
      <div
        style={{
          width: 70,
          height: 70,
          borderRadius: 18,
          background: "rgba(212,160,23,.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 25,
        }}
      >
        <Icon size={36} color="#d4a017" />
      </div>

      <h3
        style={{
          fontSize: "28px",
          marginBottom: "18px",
        }}
      >
        {card.title}
      </h3>

      <p
        style={{
          color: "#9d9d9d",
          lineHeight: 1.8,
          fontSize: "18px",
        }}
      >
        {card.text}
      </p>
    </motion.div>
  );
})}
        </div>
      </div>
    </section>
  );
}