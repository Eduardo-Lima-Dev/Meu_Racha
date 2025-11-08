"use client";

import React from "react";
import { calcularMedia } from "../utils/calcularMedia";

interface Jogador {
  id: string;
  nome: string;
  gols: number;
  assistencias: number;
  votos: { userId: string; vote: number }[];
  excluirDaVotacao: boolean;
}

interface JogadorCardProps {
  jogador: Jogador;
}

const JogadorCard: React.FC<JogadorCardProps> = ({ jogador }) => {
  // Calcula a média de estrelas com base nos votos
  const totalVotos = jogador.votos?.reduce((acc, v) => acc + v.vote, 0) || 0;
  const media = calcularMedia(totalVotos, jogador.votos?.length);

  const renderStars = (quantidade: number) => {
    const estrelas = [];
    for (let i = 0; i < 5; i++) {
      estrelas.push(
        <span key={i} className={i < quantidade ? "text-yellow-400" : "text-gray-400"}>
          ★
        </span>
      );
    }
    return estrelas;
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 shadow-md rounded-lg flex flex-col items-start w-full">
      <h3 className="text-lg font-semibold mb-2">{jogador.nome}</h3>
      <p>⚽ Gols: {jogador.gols}</p>
      <p>🎯 Assistências: {jogador.assistencias}</p>
      <p className="flex items-center">
        ⭐ Média de Estrelas:&nbsp;
        {renderStars(Math.round(media))}
        <span className="ml-2">({media.toFixed(2)})</span>
      </p>
    </div>
  );
};

export default JogadorCard;
