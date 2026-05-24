export function formatTokens(n: number): string {
  if (n >= 100000000) return (n / 100000000).toFixed(2) + '\u4ebf'
  if (n >= 10000) return (n / 10000).toFixed(1) + '\u4e07'
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K'
  return String(n)
}
export function formatCost(usd: number, rate: number): string {
  const cny = usd * rate
  if (cny === 0) return '\u00a50.00'
  if (cny < 0.01) return '<\u00a50.01'
  return '\u00a5' + cny.toFixed(2)
}
