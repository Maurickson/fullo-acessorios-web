import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Páginas
import Home from "./pages/Home";
import Cadastro from "./pages/Cadastro";

// Componentes Globais
import Header from "./components/Header";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <Router>
      {/* Header fixo em todas as páginas */}
      <Header />

      {/* Conteúdo das rotas */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cadastro" element={<Cadastro />} />
      </Routes>

      {/* Botão Flutuante do WhatsApp */}
      <WhatsAppButton />
    </Router>
  );
}

export default App;
