import React from "react";
import { Link } from "react-router-dom";
import { SlidersHorizontal, ArrowDownAZ } from "lucide-react";

// Import das imagens reais
import anelOndas from "../../assets/produtos/Anel_Ondas.png";
import anelSolitario from "../../assets/produtos/Anel_Solitário_Prata.png";
import brincoOuro from "../../assets/produtos/Brincos_de_Ouro.png";
import brincoPendente from "../../assets/produtos/Brincos_Pendentes.png";
import pulseiraMalha from "../../assets/produtos/Pulseira_Malha.png";
import pulseiraKailua from "../../assets/produtos/Puseira_Kailua.png";
import colarChoker from "../../assets/produtos/Colar_Choker.png";
import colarPerola from "../../assets/produtos/Colar_Pérola.png";

const products = [
  { id: 1, name: "Anel Ondas", price: "R$ 48,00", img: anelOndas },
  {
    id: 2,
    name: "Anel Solitário Prata",
    price: "R$ 65,90",
    img: anelSolitario,
  },
  {
    id: 3,
    name: "Brincos de Argola Média Ouro",
    price: "R$ 89,90",
    img: brincoOuro,
  },
  { id: 4, name: "Brinco Leaf Prata", price: "R$ 59,00", img: brincoPendente },
  {
    id: 5,
    name: "Pulseira Malha Milanesa",
    price: "R$ 79,90",
    img: pulseiraMalha,
  },
  { id: 6, name: "Pulseira Kailua", price: "R$ 75,00", img: pulseiraKailua },
  { id: 7, name: "Colar Choker", price: "R$ 55,00", img: colarChoker },
  { id: 8, name: "Colar Pérola", price: "R$ 120,00", img: colarPerola },
];

const ProductCard = ({ product }) => (
  <div className="group cursor-pointer">
    <div className="bg-neutral-200 overflow-hidden rounded-sm">
      <img
        src={product.img}
        alt={product.name}
        className="w-full h-79 object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>

    <div className="mt-3">
      <p className="font-['Lato'] text-sm tracking-wide text-neutral-800">
        {product.name}
      </p>
      <p className="font-['Lato'] text-sm text-neutral-600 mt-1">
        {product.price}
      </p>
    </div>
  </div>
);

const Home = () => {
  return (
    <div className="px-6 md:px-16 py-10">
      {/* Breadcrumb */}
      <nav
        className="text-xs font-['Lato'] text-neutral-600 flex flex-wrap gap-1 mb-8"
        aria-label="Breadcrumb"
      >
        <Link to="/" className="hover:text-black transition">
          Início
        </Link>
        <span>{">"}</span>
        <span className="hover:text-black transition">OUTLET</span>
        <span>{">"}</span>
        <span className="hover:text-black transition">ACESSÓRIOS</span>
        <span>{">"}</span>
        <span className="font-semibold text-neutral-800">
          BRINCOS, COLARES E PULSEIRAS
        </span>
      </nav>

      {/* Barra de Filtros */}
      <div className="flex items-center gap-4 mb-10">
        <button className="flex items-center px-4 py-2 border text-sm font-['Lato'] rounded-sm border-neutral-300 bg-neutral-50 hover:bg-neutral-100 transition">
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Filtros
        </button>

        <button className="flex items-center px-4 py-2 border text-sm font-['Lato'] rounded-sm border-neutral-300 bg-neutral-50 hover:bg-neutral-100 transition">
          <ArrowDownAZ className="w-4 h-4 mr-2" />
          Ordenar
        </button>
      </div>

      {/* Grid de Produtos */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {/* Rodapé simples */}
      <div className="text-center py-8 text-sm font-['Lato'] text-neutral-500">
        Mostrando {products.length} de {products.length} itens.
      </div>
    </div>
  );
};

export default Home;
