"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Qu'est-ce qu'ELYOM ?",
    a: "ELYOM est un employé virtuel basé sur l'intelligence artificielle capable d'automatiser les tâches répétitives, répondre à vos clients et assister votre entreprise 24h/24.",
  },
  {
    q: "Combien de temps faut-il pour le mettre en place ?",
    a: "La plupart des entreprises sont opérationnelles en moins de 48 heures après la configuration.",
  },
  {
    q: "Dois-je avoir des compétences techniques ?",
    a: "Non. Nous nous occupons de toute l'installation et de la configuration.",
  },
  {
    q: "Mes données sont-elles sécurisées ?",
    a: "Oui. Toutes les données sont protégées avec des protocoles de sécurité modernes et des connexions chiffrées.",
  },
  {
    q: "Puis-je faire évoluer mon abonnement ?",
    a: "À tout moment. Vous pouvez passer à une offre supérieure selon les besoins de votre entreprise.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      style={{
        background: "#050505",
        padding: "140px 40px",
      }}
    >
      <div
        style={{
          maxWidth: 950,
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
          QUESTIONS FRÉQUENTES
        </p>

        <h2
          style={{
            textAlign: "center",
            fontSize: 58,
            marginTop: 20,
            marginBottom: 70,
          }}
        >
          Tout ce que vous devez savoir
        </h2>

        {faqs.map((faq, index) => (
          <div
            key={faq.q}
            style={{
              background: "#101010",
              border: "1px solid #232323",
              borderRadius: 22,
              marginBottom: 18,
              overflow: "hidden",
            }}
          >
            <button
              onClick={() =>
                setOpen(open === index ? null : index)
              }
              style={{
                width: "100%",
                background: "transparent",
                border: "none",
                color: "white",
                padding: "28px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              {faq.q}

              <motion.div
                animate={{
                  rotate: open === index ? 180 : 0,
                }}
              >
                <ChevronDown />
              </motion.div>
            </button>

            <AnimatePresence>
              {open === index && (
                <motion.div
                  initial={{
                    height: 0,
                    opacity: 0,
                  }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                  }}
                >
                  <p
                    style={{
                      color: "#bcbcbc",
                      padding: "0 28px 28px",
                      lineHeight: 1.8,
                      fontSize: 18,
                    }}
                  >
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}