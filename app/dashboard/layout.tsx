import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        background: "#050505",
        color: "#fff",
      }}
    >
      <Sidebar />

      <div
  style={{
    flex: 1,
    display: "flex",
    flexDirection: "column",
  }}
>
  <Header />

  <div
    style={{
      flex: 1,
      overflow: "auto",
    }}
  >
    {children}
  </div>
</div>
    </main>
  );
}