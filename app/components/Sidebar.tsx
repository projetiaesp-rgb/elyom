"use client";

export default function Sidebar() {
  const menu = [
    "Dashboard",
    "Clients",
    "Employés IA",
    "Facturation",
    "Paramètres",
  ];

  return (
    <aside
      style={{
        width: 280,
        background: "#0B0B0B",
        borderRight: "1px solid #1f1f1f",
        padding: 30,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Logo */}
      <img
        src="/logo.png"
        alt="ELYOM"
        style={{
          width: 150,
          marginBottom: 50,
          alignSelf: "center",
        }}
      />

      {/* Menu */}
      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {menu.map((item, index) => (
          <div
            key={item}
            style={{
              padding: "14px 18px",
              borderRadius: 12,
              cursor: "pointer",
              background:
                index === 0
                  ? "linear-gradient(90deg,#C99A2E,#F2D37B)"
                  : "transparent",
              color: index === 0 ? "#000" : "#d7d7d7",
              fontWeight: 600,
              transition: "0.3s",
            }}
          >
            {item}
          </div>
        ))}
      </nav>

      <div style={{ flex: 1 }} />

      {/* Bas de la sidebar */}
      <div
        style={{
          color: "#777",
          fontSize: 13,
          textAlign: "center",
        }}
      >
        ELYOM AI v1.0
      </div>
    </aside>
  );
}