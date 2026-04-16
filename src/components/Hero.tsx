"use client";

import { useState, useEffect } from "react";

export default function Hero() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisivel(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative bg-carvao overflow-hidden">
      <div className="flex flex-col items-center justify-center text-center py-10 ">
        <p className="text-ouro text-[12px] font-serif tracking-[3px] mb-3">
          Desde 1992 - Recife, PE
        </p>

        <div className="bg-ouro h-px w-10 mb-6" />
        <h1 className="text-creme text-4xl font-bold">
          A Arte do <br /> <span className="text-ouro">Bom Corte</span>
        </h1>

        <p className="text-muted text-sm mt-6 mb-6">
        Tradição, estilo e precisão em cada detalhe.
        </p>

        <div className="flex flex-col gap-3 w-90">
        <button className="bg-ouro text-carvao tracking-[1.5px] py-2 rounded-[10px] hover:brightness-110">
            Agendar Agora
        </button>
         <button className="bg-carvao border-creme border text-creme tracking-[1.5px] py-2 rounded-[10px] hover:brightness-110">
            Nossos Serviços
        </button>
        </div>
      </div>
    </section>
  );
}
