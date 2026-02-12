import React from 'react';

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-12">
      <div className="relative h-32 w-32">
        {/* Círculos Orbitais - Estilo Radar Webbb3 */}
        <div className="absolute inset-0 rounded-full border-2 border-bbb-blue/20 animate-[ping_3s_linear_infinite]" />
        <div className="absolute inset-0 rounded-full border-2 border-bbb-pink/20 animate-[ping_3s_linear_infinite_1s]" />
        <div className="absolute inset-0 rounded-full border-2 border-bbb-yellow/20 animate-[ping_3s_linear_infinite_2s]" />

        {/* Círculo Principal Giratório */}
        <div className="absolute inset-0 block rounded-full border-t-4 border-l-4 border-bbb-blue animate-spin shadow-[0_0_20px_rgba(0,163,255,0.5)]" />
        
        {/* Olho Central (Símbolo do BBB) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-12 w-12 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-[0_0_30px_#fff]">
            {/* Pupila que "segue" a conexão */}
            <div className="h-6 w-6 rounded-full bg-black animate-pulse" />
            <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-white/80" />
          </div>
        </div>
      </div>
      
      <div className="text-center">
        <h3 className="text-xl font-black italic text-white uppercase tracking-tighter animate-pulse">
          Conectando ao <span className="text-bbb-blue">Big</span> <span className="text-bbb-pink">Blockchain</span> <span className="text-bbb-yellow">Brother</span>
        </h3>
        <p className="mt-2 text-[10px] text-gray-400 uppercase tracking-[0.3em] font-bold">
          Sincronizando com a rede...
        </p>
      </div>
    </div>
  );
}
