export const calcularMedia = (
  valorTotal: number | undefined,
  quantidade: number | undefined
): number => {
  if (!valorTotal || !quantidade || quantidade === 0) return 0;
  const media = calcularMedia(jogador.valorTotal, jogador.quantidade);
...
{renderStars(media)}
⭐ Média de Estrelas: {media.toFixed(2)}
  return Math.round(media);
};
