"use client";

import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#050505",
        borderTop: "1px solid #1e1e1e",
        padding: "80px 40px 40px",
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: 60,
        }}
      >
        {/* Logo */}

        <div>
          <h2
            style={{
              fontSize: 42,
              fontWeight: 900,
              color: "#fff",
              marginBottom: 20,
            }}
          >
            <span style={{ color: "#d4a017" }}>ELY</span>OM
          </h2>

          <p
            style={{
              color: "#999",
              lineHeight: 1.8,
              maxWidth: 420,
            }}
          >
            L'employé virtuel qui automatise votre entreprise,
            répond à vos clients et vous fait gagner un temps précieux.
          </p>
        </div>

        {/* Produit */}

        <div>
          <h3 style={{ marginBottom: 20 }}>
            Produit
          </h3>

          <ul
            style={{
              listStyle: "none",
              padding: 0,
              color: "#999",
              lineHeight: 2.4,
            }}
          >
            <li>Fonctionnalités</li>
            <li>Tarifs</li>
            <li>Démonstration</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* Société */}

        <div>
          <h3 style={{ marginBottom: 20 }}>
            Société
          </h3>

          <ul
            style={{
              listStyle: "none",
              padding: 0,
              color: "#999",
              lineHeight: 2.4,
            }}
          >
            <li>À propos</li>
            <li>Blog</li>
            <li>Mentions légales</li>
            <li>Confidentialité</li>
          </ul>
        </div>

        {/* Contact */}

        <div>
          <h3 style={{ marginBottom: 20 }}>
            Contact
          </h3>

          <div
            style={{
              display: "flex",
              gap: 10,
              marginBottom: 18,
              color: "#999",
            }}
          >
            <Mail size={18} color="#d4a017" />
            contact@elyom.ai
          </div>

          <div
            style={{
              display: "flex",
              gap: 10,
              marginBottom: 18,
              color: "#999",
            }}
          >
            <Phone size={18} color="#d4a017" />
            +34 XX XX XX XX XX
          </div>

          <div
            style={{
              display: "flex",
              gap: 10,
              color: "#999",
            }}
          >
            <MapPin size={18} color="#d4a017" />
            Alicante • Espagne
          </div>
        </div>
      </div>

      {/* Bas du footer */}

      <div
        style={{
          borderTop: "1px solid #1e1e1e",
          marginTop: 70,
          paddingTop: 30,
          textAlign: "center",
          color: "#666",
          fontSize: 15,
        }}
      >
        © {new Date().getFullYear()} ELYOM — Tous droits réservés.
      </div>
    </footer>
  );
}