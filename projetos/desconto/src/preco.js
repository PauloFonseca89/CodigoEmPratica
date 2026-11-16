// Ticket OF-001: o cliente com uma compra de 100 euros não recebe desconto.
// Contrato completo no README. Corrige também a entrada negativa.
export function totalFinal(centimos) {
  if (centimos > 10000) return Math.round(centimos * 0.9);
  return centimos;
}
