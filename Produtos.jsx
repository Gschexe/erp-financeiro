import { useState } from "react";

export default function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");

  const salvar = () => {
    setProdutos([...produtos, { nome, preco }]);
    setNome("");
    setPreco("");
  };

  return (
    <div>
      <h1>Produtos</h1>
      <input placeholder="Nome" value={nome} onChange={e=>setNome(e.target.value)} />
      <input placeholder="Preço" value={preco} onChange={e=>setPreco(e.target.value)} />
      <button onClick={salvar}>Salvar</button>
      <ul>
        {produtos.map((p,i)=>(
          <li key={i}>{p.nome} - R$ {p.preco}</li>
        ))}
      </ul>
    </div>
  );
}
