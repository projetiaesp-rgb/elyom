"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Calendar,
  FileText,
  Mail,
  BarChart3,
  Workflow,
} from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "Assistant intelligent",
    text: "ELYOM répond à vos clients et assiste vos équipes 24h/24.",
  },
  {
    icon: Mail,
    title: "Gestion des emails",
    text: "Réponses automatiques, tri et suivi de vos conversations.",
  },
  {
    icon: Calendar,
    title: "Agenda intelligent",
    text: "Organisation automatique de vos rendez-vous et disponibilités.",
  },
  {
    icon: FileText,
    title: "Documents",
    text: "Création de devis, comptes rendus et documents en quelques secondes.",
  },
  {
    icon: Workflow,
    title: "Automatisation",
    text: "Reliez tous vos outils pour automatiser votre activité.",
  },
  {
    icon: BarChart3,
    title: "Analyse",
    text: "Des statistiques en temps réel pour piloter votre entreprise.",
  },
];

export default function Features() {
  return (
    <section
      style={{
        background: "#050505",
        padding: "140px 40px",
      }}
    >
      <div
        style={{
          maxWidth: 1350,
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
          FONCTIONNALITÉS
        </p>

        <h2
          style={{
            fontSize: 58,
            textAlign: "center",
            marginTop: 20,
            marginBottom: 70,
          }}
        >
          Tout ce qu'ELYOM peut faire
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 30,
          }}
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                transition={{ duration: 0.25 }}
                style={{
                  background: "#101010",
                  border: "1px solid #232323",
                  borderRadius: 26,
                  padding: 35,
                  boxShadow: "0 0 35px rgba(212,160,23,.04)",
                }}
              >
                <div
                  style={{
                    width: 70,
                    height: 70,
                    borderRadius: 18,
                    background: "rgba(212,160,23,.10)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 25,
                  }}
                >
                  <Icon size={34} color="#d4a017" />
                </div>

                <h3
                  style={{
                    fontSize: 28,
                    marginBottom: 15,
                  }}
                >
                  {feature.title}
                </h3>

                <p
                  style={{
                    color: "#a5a5a5",
                    lineHeight: 1.8,
                  }}
                >
                  {feature.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}