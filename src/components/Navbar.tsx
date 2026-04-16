"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);

  const links = ["Início", "Serviços", "Galeria", "Contato"];

  return (
    <nav className="bg-carvao-escuro border-b border-ouro/30 ">
      <div className="flex justify-between items-center  h-14 ">
        <span className="font-serif text-ouro tracking-[2px] text-sm px-5">
          BARBEARIA <span className="text-creme">NOBRE</span>
        </span>
        {/* hambúrguer — visível no mobile, hidden no desktop */}
        <button
          className="flex flex-col gap-1.5 p-1"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          <span
            className={`bg-ouro w-5 h-px transition-all ${menuAberto ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`bg-ouro w-5 h-px transition-all ${menuAberto ? "opacity-0" : ""}`}
          />
          <span
            className={`bg-ouro w-5 h-px transition-all ${menuAberto ? "-rotate-45 -translate-y-2 w-5 " : ""}`}
          />
        </button>
      </div>
      {/* menu dropdown mobile */}
      {menuAberto && (
        <div className="md:hidden bg-carvao-escuro border-t border-ouro/70 pt-2 flex flex-col gap-1 w-full">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-ouro text-xs tracking-[2px] py-3 border-b border-ouro/10 px-5"
              onClick={() => setMenuAberto(false)}
            >
              {link.toUpperCase()}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
