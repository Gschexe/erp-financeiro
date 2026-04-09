import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Produtos from "./pages/Produtos";
import Vendas from "./pages/Vendas";
import Historico from "./pages/Historico";
import Pendentes from "./pages/Pendentes";

export default function App() {
  const [pagina, setPagina] = useState("dashboard");

  const renderPage = () => {
    switch (pagina) {
      case "produtos": return <Produtos />;
      case "vendas": return <Vendas />;
      case "historico": return <Historico />;
      case "pendentes": return <Pendentes />;
      default: return <Dashboard />;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar setPagina={setPagina} />
      <div style={{ flex: 1, padding: 20 }}>
        <Topbar />
        {renderPage()}
      </div>
    </div>
  );
}
