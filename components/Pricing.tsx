export default function Pricing() {
  const plans = [
    {
      name: "Essential",
      price: "99€",
      badge: "",
      color: "#1b1b1b",
      features: [
        "1 collaborateur IA",
        "Réponses automatiques",
        "Support e-mail",
        "Disponible 24h/24",
      ],
    },
    {
      name: "Professional",
      price: "299€",
      badge: "LE PLUS POPULAIRE",
      color: "#d4a017",
      features: [
        "Tout Essential",
        "CRM",
        "Automatisations",
        "Agenda",
        "Assistant personnalisé",
      ],
    },
    {
      name: "Executive",
      price: "499€",
      badge: "",
      color: "#1b1b1b",
      features: [
        "Tout Professional",
        "Multi collaborateurs",
        "Rapports IA",
        "API",
      ],
    },
    {
      name: "Infinity",
      price: "À partir de 990€",
      badge: "",
      color: "#1b1b1b",
      features: [
        "IA sur mesure",
        "Développement spécifique",
        "Accompagnement dédié",
      ],
    },
  ];

  return (
    <section
      style={{
        padding: "140px 40px",
        background: "#050505",
      }}
    >
      <div
        style={{
          maxWidth: "1350px",
          margin: "auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "80px",
          }}
        >
          <p
            style={{
              color: "#d4a017",
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            VOTRE FUTUR COLLABORATEUR IA
          </p>

          <h2
            style={{
              fontSize: "60px",
              marginTop: 20,
              marginBottom: 25,
            }}
          >
            Choisissez votre formule
          </h2>

          <p
            style={{
              color: "#999",
              fontSize: "20px",
              maxWidth: "750px",
              margin: "auto",
              lineHeight: 1.8,
            }}
          >
            Un salarié coûte souvent entre 2 500€ et 4 000€ par mois.
            ELYOM travaille 24h/24 à partir de seulement 99€/mois.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "25px",
          }}
        >
          {plans.map((plan) => (
            <div
              key={plan.name}
              style={{
                background: "#111",
                border:
                  plan.badge !== ""
                    ? "2px solid #d4a017"
                    : "1px solid #222",
                borderRadius: "24px",
                padding: "40px",
              }}
            >
              {plan.badge && (
                <div
                  style={{
                    background: "#d4a017",
                    color: "#111",
                    padding: "8px 14px",
                    borderRadius: "50px",
                    display: "inline-block",
                    fontWeight: 700,
                    marginBottom: "25px",
                  }}
                >
                  {plan.badge}
                </div>
              )}

              <h3
                style={{
                  fontSize: "32px",
                }}
              >
                {plan.name}
              </h3>

              <div
                style={{
                  fontSize: "52px",
                  color: "#d4a017",
                  fontWeight: 800,
                  margin: "20px 0 35px",
                }}
              >
                {plan.price}
              </div>

              {plan.features.map((feature) => (
                <p
                  key={feature}
                  style={{
                    color: "#d0d0d0",
                    marginBottom: "16px",
                  }}
                >
                  ✔ {feature}
                </p>
              ))}

              <button
                style={{
                  marginTop: "35px",
                  width: "100%",
                  padding: "16px",
                  background:
                    plan.badge !== ""
                      ? "#d4a017"
                      : "transparent",
                  color:
                    plan.badge !== ""
                      ? "#111"
                      : "#fff",
                  border:
                    plan.badge !== ""
                      ? "none"
                      : "1px solid #444",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                Choisir
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}