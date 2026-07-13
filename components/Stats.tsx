"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "20h+",
    title: "gagnées chaque semaine",
  },
  {
    value: "24/7",
    title: "disponible sans interruption",
  },
  {
    value: "70%",
    title: "de tâches automatisées",
  },
  {
    value: "∞",
    title: "évolutif avec votre entreprise",
  },
];

export default function Stats() {
  return (
    <section
      style={{
        padding: "140px 40px",
        background: "#090909",
      }}
    >
      <div
        style={{
          maxWidth: 1300,
          margin: "auto",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: 58,
            marginBottom: 20,
          }}
        >
          Plus qu'un logiciel.
          <br />
          Un collaborateur rentable.
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#999",
            fontSize: 22,
            maxWidth: 800,
            margin: "auto",
            marginBottom: 80,
          }}
        >
          Chaque minute perdue coûte de l'argent.
          ELYOM travaille pendant que vous développez votre entreprise.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 30,
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              style={{
                background: "#101010",
                border: "1px solid #222",
                borderRadius: 30,
                padding: "60px 30px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 70,
                  fontWeight: 900,
                  color: "#d4a017",
                  marginBottom: 20,
                }}
              >
                {stat.value}
              </div>

              <div
                style={{
                  color: "#cfcfcf",
                  fontSize: 20,
                }}
              >
                {stat.title}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}