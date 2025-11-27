import React, { useState } from "react";
import Flor from "../../assets/logo-flor.png"; // marque a água

const Cadastro = () => {
  const [activeTab, setActiveTab] = useState("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (activeTab === "login") {
      setMessage("Bem-vinda de volta! Login realizado com sucesso.");
    } else {
      if (password !== confirmPassword) {
        setMessage("Erro: As senhas não coincidem.");
        return;
      }
      setMessage("Conta criada com sucesso! Aproveite suas compras.");
    }
  };

  const inputClass =
    "w-full px-4 py-3 border border-gray-300 rounded-sm bg-white/70 backdrop-blur-sm text-[15px] font-light focus:outline-none focus:border-black transition";

  const labelClass =
    "block text-[11px] uppercase tracking-[0.25em] text-gray-700 font-semibold mb-1";

  const buttonClass =
    "w-full py-3 bg-black text-white text-xs uppercase tracking-[0.35em] font-semibold hover:bg-neutral-800 transition-colors duration-300 text-center";

  const successMessageClass =
    "bg-green-50 text-green-700 p-3 mb-4 text-sm border border-green-200 text-center";

  const errorMessageClass =
    "bg-red-50 text-red-700 p-3 mb-4 text-sm border border-red-300 text-center";

  return (
    <div className="relative min-h-[calc(100vh-100px)] flex items-center justify-center px-4 py-14 bg-neutral-50 overflow-hidden">
      {/* 🌸 Marca d'água suave */}
      <img
        src={Flor}
        alt="Flor marca d'água"
        className="absolute opacity-[0.07] w-[70%] md:w-[40%] bottom-[-5%] right-[-10%] pointer-events-none select-none"
      />

      {/* Card */}
      <div className="relative w-full max-w-md bg-white/80 backdrop-blur-sm border border-neutral-200 shadow-md rounded-sm z-10">
        {/* Abas */}
        <div className="flex border-b border-neutral-200 bg-neutral-50/40 backdrop-blur-sm">
          <button
            onClick={() => {
              setActiveTab("login");
              setMessage("");
            }}
            className={`flex-1 py-4 text-xs font-semibold uppercase tracking-[0.3em] transition relative
              ${
                activeTab === "login"
                  ? "text-black after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-black"
                  : "text-neutral-400 hover:text-neutral-600"
              }
            `}
          >
            Entrar
          </button>

          <button
            onClick={() => {
              setActiveTab("register");
              setMessage("");
            }}
            className={`flex-1 py-4 text-xs font-semibold uppercase tracking-[0.3em] transition relative
              ${
                activeTab === "register"
                  ? "text-black after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-black"
                  : "text-neutral-400 hover:text-neutral-600"
              }
            `}
          >
            Criar Conta
          </button>
        </div>

        {/* Conteúdo */}
        <div className="p-8">
          <h2 className="text-3xl font-serif tracking-[0.2em] text-neutral-800 text-center mb-1">
            {activeTab === "login" ? "Bem-vindo(a)" : "Novo Cliente"}
          </h2>

          <p className="text-sm text-neutral-500 text-center mb-8 tracking-wide">
            {activeTab === "login"
              ? "Acesse sua conta para continuar."
              : "Preencha os dados para criar sua conta."}
          </p>

          {message && (
            <div
              className={
                message.startsWith("Erro")
                  ? errorMessageClass
                  : successMessageClass
              }
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Nome – Apenas cadastro */}
            {activeTab === "register" && (
              <div className="mb-5">
                <label className={labelClass}>Nome Completo</label>
                <input
                  type="text"
                  placeholder="Seu nome"
                  className={inputClass}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}

            {/* Email */}
            <div className="mb-5">
              <label className={labelClass}>E-mail</label>
              <input
                type="email"
                placeholder="seu@email.com"
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Senha */}
            <div className="mb-5">
              <label className={labelClass}>Senha</label>
              <input
                type="password"
                placeholder="********"
                className={inputClass}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Confirmar senha */}
            {activeTab === "register" && (
              <div className="mb-8">
                <label className={labelClass}>Confirmar Senha</label>
                <input
                  type="password"
                  placeholder="********"
                  className={inputClass}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            )}

            {/* Botão */}
            <button type="submit" className={buttonClass}>
              {activeTab === "login"
                ? "Acessar Minha Conta"
                : "Criar Minha Conta"}
            </button>
          </form>

          {/* Esqueci senha */}
          {activeTab === "login" && (
            <div className="mt-4 text-center">
              <a className="text-neutral-600 hover:text-black hover:border-b hover:border-black pb-[1px] text-sm tracking-wide transition">
                Esqueceu sua senha?
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cadastro;
