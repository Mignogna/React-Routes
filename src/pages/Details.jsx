import React from "react";
import { useParams, Link, useNavigate } from "react-router";
import produtos from "../assets/data";

export function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  if (id) {
    const produto = produtos.find((p) => p.id === id);
    if (!produto) {
      return (
        <div className="products-page body">
          <h1>Produto Não encontrado</h1>
          <Link to="/products">Voltar Produtos</Link>
        </div>
      );
    }

    return (
      <div className="products-page body">
        <h1>Detalhes de Produto</h1>
        <h2>{produto.nome}</h2>
        <h3>Categoria: {produto.categoria}</h3>
        <h3>Preço: R${produto.preco},00</h3>
        <h3>Descrição: {produto.descricao}</h3>
        <button onClick={() => navigate(`/products/${produto.id}/info`)}>Informações</button>
        <Link to="/products">Voltar Produtos</Link>
      </div>
    );
  }
}


