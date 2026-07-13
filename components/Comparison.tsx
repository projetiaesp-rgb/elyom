"use client";

import { XCircle, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const before = [
  "Vous répondez aux emails manuellement",
  "Vous oubliez des prospects",
  "Des tâches répétitives toute la journée",
  "Vous travaillez même le soir",
  "Des rendez-vous oubliés",
];

const after = [
  "ELYOM répond automatiquement",
  "Chaque prospect est relancé",
  "Les tâches sont automatisées",
  "Votre IA travaille 24h/24",
  "Agenda organisé automatiquement",
];

export default function Comparison() {
  return (
    <section
      style={{
        background: "#090909",
        padding: "150px 40px",
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "auto",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: 60,
            marginBottom: 90,
          }}
        >
          Avant et après ELYOM
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 40,
          }}
        >
          {/* Avant */}

          <motion.div
            whileHover={{ y: -6 }}
            style={{
              background: "#111",
              border: "1px solid #222",
              borderRadius: 30,
              padding: 45,
            }}
          >
            <h3
              style={{
                color: "#ff5a5a",
                fontSize: 34,
                marginBottom: 40,
              }}
            >
              ❌ Sans ELYOM
            </h3>

            {before.map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  gap: 15,
                  marginBottom: 24,
                  alignItems: "center",
                }}
              >
                <XCircle color="#ff5a5a" />

                <span
                  style={{
                    fontSize: 20,
                    color: "#cfcfcf",
                  }}
                >
                  {item}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Après */}

          <motion.div
            whileHover={{ y: -6 }}
            style={{
              background:
                "linear-gradient(180deg,#111,#16120a)",
              border: "1px solid #d4a017",
              borderRadius: 30,
              padding: 45,
              boxShadow:
                "0 0 50px rgba(212,160,23,.15)",
            }}
          >
            <h3
              style={{
                color: "#d4a017",
                fontSize: 34,
                marginBottom: 40,
              }}
            >
              ✅ Avec ELYOM
            </h3>

            {after.map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  gap: 15,
                  marginBottom: 24,
                  alignItems: "center",
                }}
              >
                <CheckCircle color="#d4a017" />

                <span
                  style={{
                    fontSize: 20,
                    color: "#fff",
                  }}
                >
                  {item}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}