"use client";

import { useState, useRef, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function AgentPage() {
  const params = useParams();
const id = String(params.id);
  
  const agentName =
  id === "commercial"
    ? "Commercial"
    : id === "comptable"
    ? "Comptable"
    : id === "support"
    ? "Support"
    : id === "rh"
    ? "Responsable RH"
    : "Employé IA";

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
useEffect(() => {
  async function loadMessages() {
    try {
      const res = await fetch(`/api/chat/messages?agent=${id}`);
      const data = await res.json();

      if (Array.isArray(data) && data.length > 0) {
        setMessages(
          data.map((m: any) => ({
            role: m.role,
            content: m.content,
          }))
        );
      } else {
        setMessages([
          {
            role: "assistant",
              content: `Bonjour Mylan 👋 Je suis votre ${agentName}. Comment puis-je vous aider aujourd'hui ?`,
          },
        ]);
      }
    } catch (err) {
      console.error(err);

      setMessages([
        {
          role: "assistant",
          content: `Bonjour Mylan 👋 Je suis votre ${agentName}. Comment puis-je vous aider aujourd'hui ?`
        },
      ]);
    }
  }

  loadMessages();
}, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  async function sendMessage() {
    if (!message.trim() || loading) return;

    const currentMessage = message;

    const updatedMessages: Message[] = [
      ...messages,
      {
        role: "user",
        content: currentMessage,
      },
    ];

    setMessages(updatedMessages);
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
body: JSON.stringify({
  agent: id,
  messages: updatedMessages,
}),
});

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.message ?? "Une erreur est survenue.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Impossible de contacter l'IA.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        background: "#090909",
        color: "white",
      }}
    >
      {/* Header */}
      <div
        style={{
          height: 90,
          display: "flex",
          alignItems: "center",
          padding: "0 35px",
          borderBottom: "1px solid #1d1d1d",
          gap: 18,
        }}
      >
        <Image src="/logo.png" alt="ELYOM" width={50} height={50} />

        <div>
          <h2
            style={{
              margin: 0,
              color: "var(--elyom-gold)",
            }}
          >
            <>
  {agentName}
  <br />
  ID : {String(id)}
</>

          </h2>

          <p
            style={{
              margin: 0,
              color: "#8b8b8b",
            }}
          >
            Employé IA • En ligne
          </p>
        </div>
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: 35,
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent:
                msg.role === "user" ? "flex-end" : "flex-start",
              marginBottom: 20,
            }}
          >
            <div
             style={{
  background:
    msg.role === "assistant"
      ? "#161616"
      : "linear-gradient(135deg,#C98B16 0%,#E6B94C 35%,#F3D57B 70%,#FFF4B8 100%)",
  color: msg.role === "assistant" ? "#fff" : "#111",
  borderRadius: 18,
  padding: "18px 22px",
  maxWidth: 700,
  lineHeight: 1.7,
  whiteSpace: "pre-wrap",
  boxShadow:
    msg.role === "user"
      ? "0 10px 30px rgba(212,160,23,.35)"
      : "none",
}}
            >
              {msg.content}
            </div>
          </div>
        ))}

        <div ref={messagesEndRef} />
      </div>

      {/* Zone de saisie */}
      <div
        style={{
          padding: 25,
          borderTop: "1px solid #1d1d1d",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 15,
          }}
        >
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            placeholder="Écrivez un message..."
            disabled={loading}
            style={{
              flex: 1,
              padding: 18,
              background: "#161616",
              color: "white",
              borderRadius: 16,
              border: "1px solid #2a2a2a",
              outline: "none",
              fontSize: 16,
            }}
          />

          <button
            onClick={sendMessage}
            disabled={loading}
            style={{
              width: 180,
              border: "none",
              borderRadius: 16,
              background: "var(--elyom-gold)",
              color: "#111",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {loading ? "..." : "Envoyer"}
          </button>
        </div>
        <div
  
  style={{
    display: "flex",
    gap: 12,
    marginBottom: 18,
    flexWrap: "wrap",
  }}
>
  {[
    {
      icon: "📎",
      label: "Fichier",
      prompt: "",
    },
    {
      icon: "📄",
      label: "Devis",
      prompt: "Prépare un devis professionnel.",
    },
    {
      icon: "📧",
      label: "Email",
      prompt: "Rédige un email commercial.",
    },
    {
      icon: "☎️",
      label: "Appel",
      prompt: "Écris un script téléphonique.",
    },
    {
      icon: "💰",
      label: "Offre",
      prompt: "Prépare une offre commerciale.",
    },
    {
      icon: "👥",
      label: "Prospects",
      prompt: "Trouve-moi des prospects.",
    },
  ].map((item) => (
    <button
      key={item.label}
      onClick={() => setMessage(item.prompt)}
      style={{
        background: "#141414",
        border: "1px solid #282828",
        color: "white",
        borderRadius: 999,
        padding: "10px 18px",
        cursor: "pointer",
        transition: ".2s",
        fontWeight: 600,
      }}
    >
      {item.icon} {item.label}
    </button>
  ))}
</div>
      </div>
    </main>
  );
}