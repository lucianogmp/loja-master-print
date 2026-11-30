import { describe, expect, it } from 'vitest'
import { casaBusca } from './buscaProdutos'

describe('casaBusca', () => {
  it('acha em qualquer ordem, sem acento nem caixa', () => {
    expect(casaBusca('Cartão de Visita 4x1 - 500 un.', '4x1 cartao')).toBe(true)
    expect(casaBusca('Cartão de Visita 4x1', 'VISITA 4 x 1')).toBe(true)
    expect(casaBusca('Cartão de Visita 4x0', '4x1 cartão')).toBe(false)
    expect(casaBusca('Banner 0,5 m', 'banner 0 5')).toBe(true)
    expect(casaBusca('qualquer', '   ')).toBe(true)
  })
})
