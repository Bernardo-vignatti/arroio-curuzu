// Dados do artigo (Tabela 1 e seção 4). Não alterar sem conferir o PDF.
export type Group = {
  id: string
  name: string
  short: string
  days: number[] // comprimento médio da raiz (cm), dias 1–7
  inhibition: number // % em relação ao controle
}

export const GROUPS: Group[] = [
  { id: 'controle', name: 'Controle (água mineral)', short: 'Controle', days: [0.4, 0.9, 1.5, 2.3, 3.1, 3.8, 4.5], inhibition: 0 },
  { id: 'p1', name: 'Ponto 1 (rural)', short: 'Ponto 1', days: [0.4, 0.8, 1.4, 2.1, 2.8, 3.5, 4.1], inhibition: 8.9 },
  { id: 'p2', name: 'Ponto 2 (transição)', short: 'Ponto 2', days: [0.3, 0.6, 1.2, 1.7, 2.4, 2.8, 3.5], inhibition: 22.2 },
  { id: 'p3', name: 'Ponto 3 (urbano)', short: 'Ponto 3', days: [0.4, 0.8, 1.1, 1.5, 2.0, 2.4, 2.9], inhibition: 35.6 },
  { id: 'mp', name: 'Água com microplástico (laboratório)', short: 'Micro­plástico' /* hífen suave: quebra em telas estreitas */, days: [0.3, 0.5, 0.8, 1.0, 1.4, 1.9, 2.3], inhibition: 48.9 },
]

export const MAX_CM = 4.5

/** Interpola o comprimento de um grupo num "dia" contínuo (1..7). */
export function lengthAt(g: Group, day: number): number {
  const d = Math.min(7, Math.max(1, day)) - 1
  const i = Math.floor(d)
  const f = d - i
  const a = g.days[i]
  const b = g.days[Math.min(6, i + 1)]
  return a + (b - a) * f
}

export const fmt = (n: number, digits = 1) =>
  n.toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits })
