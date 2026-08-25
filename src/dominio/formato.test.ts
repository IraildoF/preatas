import { describe, expect, it } from 'vitest'
import {
  calcularDuracao,
  dataDeHoje,
  formatarData,
  formatarDuracao,
  pluralizar,
} from './formato'

describe('formatarData', () => {
  it('converte o formato ISO para o brasileiro', () => {
    expect(formatarData('2026-08-25')).toBe('25/08/2026')
  })

  it('preserva o primeiro dia do mês sem deslocar o fuso', () => {
    expect(formatarData('2026-01-01')).toBe('01/01/2026')
  })

  it('devolve o valor original quando o formato é inesperado', () => {
    expect(formatarData('')).toBe('')
    expect(formatarData('25/08/2026')).toBe('25/08/2026')
  })
})

describe('calcularDuracao', () => {
  it('calcula a diferença dentro do mesmo dia', () => {
    expect(calcularDuracao('14:00', '15:30')).toBe(90)
  })

  it('trata reuniões que atravessam a meia-noite', () => {
    expect(calcularDuracao('23:30', '00:30')).toBe(60)
  })

  it('devolve zero quando os horários são iguais', () => {
    expect(calcularDuracao('10:00', '10:00')).toBe(0)
  })

  it('devolve nulo para horários inválidos', () => {
    expect(calcularDuracao('', '10:00')).toBeNull()
    expect(calcularDuracao('25:00', '10:00')).toBeNull()
    expect(calcularDuracao('10:70', '11:00')).toBeNull()
  })
})

describe('formatarDuracao', () => {
  it('exibe apenas minutos abaixo de uma hora', () => {
    expect(formatarDuracao(45)).toBe('45min')
  })

  it('omite os minutos em horas exatas', () => {
    expect(formatarDuracao(120)).toBe('2h')
  })

  it('preenche os minutos com dois dígitos', () => {
    expect(formatarDuracao(65)).toBe('1h 05min')
    expect(formatarDuracao(90)).toBe('1h 30min')
  })
})

describe('pluralizar', () => {
  it('usa o singular apenas para um item', () => {
    expect(pluralizar(1, 'presente', 'presentes')).toBe('1 presente')
    expect(pluralizar(0, 'presente', 'presentes')).toBe('0 presentes')
    expect(pluralizar(3, 'presente', 'presentes')).toBe('3 presentes')
  })
})

describe('dataDeHoje', () => {
  it('usa o calendário local e completa com zeros', () => {
    expect(dataDeHoje(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05')
  })
})
