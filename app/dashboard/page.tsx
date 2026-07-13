export default function Dashboard() {
  const stats = [
    { value: "124", label: "Clients" },
    { value: "6", label: "Employés IA" },
    { value: "218", label: "Conversations" },
    { value: "42 h", label: "Temps gagné" },
  ];

  return (
    <main
      style={{
        background: "#090909",
        minHeight: "100vh",
        padding: "50px",
      }}
    >
      {/* Bienvenue */}

      <div
        style={{
          background: "#111",
          border: "1px solid #232323",
          borderRadius: "24px",
          padding: "35px",
          marginBottom: "40px",
        }}
      >
        <h1
          style={{
            color: "var(--elyom-gold)",
            fontSize: "42px",
            marginBottom: "10px",
          }}
        >
          Bonjour Mylan 👋
        </h1>

        <p
          style={{
            color: "#A0A0A0",
            fontSize: "18px",
          }}
        >
          Voici l'activité de votre entreprise aujourd'hui.
        </p>
      </div>

      {/* Statistiques */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "25px",
        }}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            style={{
              background: "#111",
              border: "1px solid #232323",
              borderRadius: "22px",
              padding: "30px",
            }}
          >
            <div
              style={{
                color: "var(--elyom-gold)",
                fontSize: "40px",
                fontWeight: 800,
              }}
            >
              {stat.value}
            </div>

            <div
              style={{
                marginTop: "10px",
                color: "#A0A0A0",
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}