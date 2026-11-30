import type { Produto } from './tipos'

export const normalizar = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

/** Produtos em que todas as palavras do termo aparecem (sem caixa nem acento) no nome, resumo ou descrição. */
export function buscarProdutos(produtos: Produto[], termo: string): Produto[] {
  const termos = normalizar(termo).split(/\s+/).filter(Boolean)
  return produtos.filter((p) => {
    const alvo = normalizar(`${p.nome} ${p.resumo} ${p.descricao}`)
    return termos.every((t) => alvo.includes(t))
  })
}

/** Para pesquisar por nome: sem caixa, sem acento e sem pontuação; "4 x 1" e "4x1" valem o mesmo. */
export const normalizarBusca = (s: string) =>
  normalizar(s)
    .replace(/(\d)\s*[x×]\s*(\d)/g, '$1x$2')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

/** Todas as palavras do termo aparecem em qualquer ordem e em qualquer parte do texto ("4x1 cartão" acha "Cartão de visita 4x1"). */
export function casaBusca(texto: string, termo: string): boolean {
  const palavras = normalizarBusca(termo).split(' ').filter(Boolean)
  if (palavras.length === 0) return true
  const alvo = normalizarBusca(texto)
  return palavras.every((p) => alvo.includes(p))
}
