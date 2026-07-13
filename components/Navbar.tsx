"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: "blur(14px)",
        background: "rgba(5,5,5,.75)",
        borderBottom: "1px solid rgba(255,255,255,.05)",
      }}
    >
      <nav
        style={{
          maxWidth: "1450px",
          margin: "0 auto",
          padding: "22px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2
          style={{
            color: "#d4a017",
            fontSize: "34px",
            fontWeight: 900,
            letterSpacing: "2px",
            cursor: "pointer",
          }}
        >
          ELYOM
        </h2>

        <div
          style={{
            display: "flex",
            gap: "38px",
            alignItems: "center",
          }}
        >
          {[
            "Fonctionnalités",
            "Comment ça marche",
            "Tarifs",
            "FAQ",
          ].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                color: "#d7d7d7",
                textDecoration: "none",
                fontWeight: 600,
                transition: ".3s",
              }}
            >
              {item}
            </a>
          ))}

          <motion.button
            whileHover={{
              scale: 1.04,
              y: -2,
            }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: "#d4a017",
              color: "#111",
              border: "none",
              padding: "14px 26px",
              borderRadius: "12px",
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 0 30px rgba(212,160,23,.35)",
            }}
          >
            Réserver une démo
          </motion.button>
        </div>
      </nav>
    </motion.header>
  );
}