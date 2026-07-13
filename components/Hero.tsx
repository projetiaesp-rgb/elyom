"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "calc(100vh - 90px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 60px",
        background: "#050505",
      }}
    >
      {/* Halo de fond */}

<div
  style={{
    position: "absolute",
    inset: 0,
    background: "#050505",
    zIndex: -2,
  }}
/>
      

      <div
        style={{
          maxWidth: 1450,
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1.05fr .95fr",
          alignItems: "center",
          gap: "40px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* ========================= */}
        {/* TEXTE */}
        {/* ========================= */}

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "#050505",
              border: "1px solid #242424",
              padding: "10px 18px",
              borderRadius: 999,
              color: "#d4a017",
              fontWeight: 700,
              marginBottom: 30,
            }}
          >
            <Sparkles size={18} />
            Votre premier employé IA
          </div>

          <h1
            style={{
              fontSize: 96,
              lineHeight: 1,
              fontWeight: 900,
              marginBottom: 25,
              letterSpacing: -3,
            }}
          >
            ELYOM
          </h1>

          <h2
            style={{
              fontSize: 58,
              lineHeight: 1.1,
              fontWeight: 800,
              marginBottom: 30,
              maxWidth: 720,
            }}
          >
            L'intelligence qui
            <br />

            <span style={{ color: "#d4a017" }}>
              rejoint votre équipe.
            </span>
          </h2>

          <p
            style={{
              fontSize: 22,
              color: "#BDBDBD",
              lineHeight: 1.8,
              maxWidth: 700,
              marginBottom: 45,
            }}
          >
            Automatisez vos tâches administratives,
            répondez à vos clients,
            organisez votre entreprise et gagnez
            un temps précieux grâce à votre
            nouveau collaborateur IA.
          </p>

          {/* Boutons */}

          <div
            style={{
              display: "flex",
              gap: 18,
              marginBottom: 40,
              flexWrap: "wrap",
            }}
          >
            <motion.button
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: .98 }}
              style={{
                background: "#d4a017",
                color: "#111",
                border: "none",
                padding: "20px 34px",
                borderRadius: 14,
                fontSize: 18,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 12,
                boxShadow:
                  "0 0 35px rgba(212,160,23,.35)",
              }}
            >
              Réserver une démonstration

              <ArrowRight size={20} />
            </motion.button>

            <motion.button
              whileHover={{ y: -3 }}
              style={{
                background: "transparent",
                color: "white",
                border: "1px solid #d4a017",
                padding: "20px 34px",
                borderRadius: 14,
                fontSize: 18,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Découvrir ELYOM
            </motion.button>
          </div>
                    {/* Badges */}

          <div
            style={{
              display: "flex",
              gap: 15,
              flexWrap: "wrap",
              marginBottom: 55,
            }}
          >
            {[
              {
                icon: <Zap size={18} />,
                text: "Disponible 24h/24",
              },
              {
                icon: <ShieldCheck size={18} />,
                text: "Sécurisé",
              },
              {
                icon: <Sparkles size={18} />,
                text: "Déploiement rapide",
              },
            ].map((item) => (
              <div
                key={item.text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "13px 18px",
                  borderRadius: 999,
                  background: "#050505",
                  border: "1px solid #242424",
                  color: "#E5E5E5",
                }}
              >
                <span style={{ color: "#d4a017" }}>
                  {item.icon}
                </span>

                {item.text}
              </div>
            ))}
          </div>

          {/* Statistiques */}

          <div
            style={{
              display: "flex",
              gap: 50,
              flexWrap: "wrap",
            }}
          >
            {[
              ["24/7", "Disponibilité"],
              ["+70%", "Temps gagné"],
              ["∞", "Évolutif"],
            ].map(([value, label]) => (
              <div key={label}>
                <div
                  style={{
                    fontSize: 42,
                    fontWeight: 800,
                    color: "#d4a017",
                  }}
                >
                  {value}
                </div>

                <div
                  style={{
                    color: "#9d9d9d",
                    marginTop: 6,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ========================= */}
        {/* ROBOT */}
        {/* ========================= */}

        <motion.div
          initial={{ opacity: 0, scale: .9 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -8, 0],
          }}
          transition={{
            duration: 6,
            repeat: 0,
          }}
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Halo */}

          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              opacity: [.5, .9, .5],
            }}
            transition={{
              duration: 5,
              repeat: 0,
            }}
            style={{
              position: "absolute",
              width: 620,
              height: 620,
              borderRadius: "50%",
              background: "#050505",
              filter: "blur(25px)",
            }}
          />

          {/* Anneau */}

          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 35,
              repeat: 0,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              width: 520,
              height: 520,
              borderRadius: "50%",
              border:
                "1px solid rgba(212,160,23,.18)",
            }}
          />
                    {/* Robot */}

          <Image
            src="/robot.png"
            alt="ELYOM Robot"
            width={720}
            height={720}
            priority
            style={{
              position: "relative",
              zIndex: 5,
              userSelect: "none",
              pointerEvents: "none",
              filter:
                "drop-shadow(0 0 60px rgba(212,160,23,.18))",
            }}
          />

        
        </motion.div>
      </div>

      {/* Dégradé bas */}

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 180,
          background: "#050505",
        }}
      />
    </section>
  );
}