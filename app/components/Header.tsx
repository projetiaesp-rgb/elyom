"use client";

export default function Header() {
  return (
    <header
      style={{
        height: 80,
        borderBottom: "1px solid #202020",
        background: "#0b0b0b",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 35px",
      }}
    >
      <div>
        <h2
          style={{
            color: "white",
            margin: 0,
            fontSize: 28,
          }}
        >
          Dashboard
        </h2>

        <p
          style={{
            color: "#8d8d8d",
            marginTop: 5,
          }}
        >
          Bienvenue sur ELYOM
        </p>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            background: "var(--elyom-gold)",
          }}
        />

        <div>
          <div
            style={{
              color: "white",
              fontWeight: 700,
            }}
          >
            Mylan
          </div>

          <div
            style={{
              color: "#888",
              fontSize: 13,
            }}
          >
            Administrateur
          </div>
        </div>
      </div>
    </header>
  );
}