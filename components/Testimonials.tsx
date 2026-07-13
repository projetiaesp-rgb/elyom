"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sophie Martin",
    company: "Cabinet comptable",
    text: "ELYOM répond à nos clients et prépare nos documents automatiquement. Nous gagnons près de 15 heures chaque semaine.",
  },
  {
    name: "Julien Robert",
    company: "Agence immobilière",
    text: "Nous répondons aux demandes 24h/24 sans recruter. Nos prospects sont rappelés instantanément.",
  },
  {
    name: "Camille Durand",
    company: "Entreprise du bâtiment",
    text: "ELYOM organise nos rendez-vous, prépare les devis et relance les clients. C'est devenu indispensable.",
  },
];

export default function Testimonials() {
  return (
    <section
      style={{
        background: "#050505",
        padding: "140px 40px",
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
          ILS NOUS FONT CONFIANCE
        </p>

        <h2
          style={{
            textAlign: "center",
            fontSize: 58,
            margin: "20px 0 80px",
          }}
        >
          Des entreprises qui gagnent déjà du temps
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 30,
          }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{
                y: -8,
                borderColor: "#d4a017",
              }}
              style={{
                background: "#111",
                border: "1px solid #222",
                borderRadius: 28,
                padding: 40,
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 4,
                  marginBottom: 25,
                }}
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={18}
                    fill="#d4a017"
                    color="#d4a017"
                  />
                ))}
              </div>

              <p
                style={{
                  color: "#cfcfcf",
                  lineHeight: 1.8,
                  marginBottom: 35,
                  fontSize: 18,
                }}
              >
                "{t.text}"
              </p>

              <div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 20,
                  }}
                >
                  {t.name}
                </div>

                <div
                  style={{
                    color: "#999",
                  }}
                >
                  {t.company}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}