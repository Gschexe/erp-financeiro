export default function Sidebar({ setPagina }) {
  return (
    <div style={{ width: 220, background: "#111827", color: "#fff", padding: 20 }}>
      <h2>ERP</h2>
      <button onClick={() => setPagina("dashboard")}>Dashboard</button><br/>
      <button onClick={() => setPagina("produtos")}>Produtos</button><br/>
      <button onClick={() => setPagina("vendas")}>Nova Venda</button><br/>
      <button onClick={() => setPagina("historico")}>Histórico</button><br/>
      <button onClick={() => setPagina("pendentes")}>Pendentes</button>
    </div>
  );
}
