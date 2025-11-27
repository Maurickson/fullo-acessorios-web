import React from "react";
import { Menu, Search, User, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

const IconButton = ({ children, onClick, className = "" }) => (
  <button
    className={`p-2 text-gray-700 hover:text-pink-600 transition-colors duration-200 ${className}`}
    onClick={onClick}
  >
    {children}
  </button>
);

const Header = () => {
  return (
    <header className="w-full border-b border-gray-100 bg-white/90 backdrop-blur-sm fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* ---- MENU ESQUERDO ---- */}
          <nav className="hidden md:flex gap-6 text-sm text-gray-700">
            <Link to="/" className="hover:text-pink-600 transition">
              Início
            </Link>
            <Link to="/cadastro" className="hover:text-pink-600 transition">
              Cadastro
            </Link>
            <Link to="/outlet" className="hover:text-pink-600 transition">
              Outlet
            </Link>
            <Link to="/acessorios" className="hover:text-pink-600 transition">
              Acessórios
            </Link>
          </nav>

          {/* ---- LOGO CENTRAL ---- */}
          <div className="flex-1 flex justify-center md:flex-none">
            <Link
              to="/"
              className="text-2xl font-serif tracking-[0.25em] text-gray-900 hover:text-pink-600 transition-colors"
            >
              FULLÔ ACESSÓRIOS
            </Link>
          </div>

          {/* ---- ÍCONES (lado direito) ---- */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            <IconButton className="hidden sm:block">
              <Search className="w-6 h-6" />
            </IconButton>

            <IconButton>
              <User className="w-6 h-6" />
            </IconButton>

            <IconButton>
              <ShoppingCart className="w-6 h-6" />
            </IconButton>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
