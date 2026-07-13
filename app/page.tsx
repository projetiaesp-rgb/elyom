"use client";

import Link from "next/link";
import {
  Users,
  Bot,
  Euro,
  MessageSquare,
} from "lucide-react";

const cards = [
  {
    icon: Users,
    title: "Clients",
    value: "24",
    href: "/dashboard/clients",
  },
  {
    icon: Bot,
    title: "Employés IA",
    value: "12",
    href: "/dashboard/agents/assistant",
  },
  {
    icon: MessageSquare,
    title: "Conversations",
    value: "1 248",
    href: "/dashboard/agents/commercial",
  },
  {
    icon: Euro,
    title: "Revenus",
    value: "18 450 €",
    href: "#",
  },
];

export default function Dashboard() {
  return (
    <main
      style={{
        background: "#090909",
        minHeight: "100vh",
        padding: 50,
      }}
    >
      <h1
        style={{
          fontSize: 42,
          color: "white",
          marginBottom: 8,
        }}
      >
        Bonjour Mylan 👋
      </h1>

      <p
        style={{
          color: "#8f8f8f",
          marginBottom: 45,
          fontSize: 18,
        }}
      >
        Voici les statistiques de votre entreprise aujourd'hui.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 25,
        }}
      >
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Link
              key={card.title}
              href={card.href}
              style={{
                textDecoration: "none",
              }}
            >
              <div
                style={{
                  background: "#111",
                  border: "1px solid #232323",
                  borderRadius: 22,
                  padding: 28,
                  transition: ".25s",
                  cursor: "pointer",
                  height: "100%",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.border =
                    "1px solid var(--elyom-gold)";
                  e.currentTarget.style.transform =
                    "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.border =
                    "1px solid #232323";
                  e.currentTarget.style.transform =
                    "translateY(0)";
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 18,
                    background: "rgba(212,175,55,.12)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginBottom: 25,
                  }}
                >
                  <Icon
                    size={30}
                    color="var(--elyom-gold)"
                  />
                </div>

                <div
                  style={{
                    color: "#9a9a9a",
                    fontSize: 17,
                  }}
                >
                  {card.title}
                </div>

                <div
                  style={{
                    color: "white",
                    fontSize: 36,
                    fontWeight: 800,
                    marginTop: 10,
                  }}
                >
                  {card.value}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}