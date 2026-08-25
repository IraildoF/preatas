/**
 * Converte `aaaa-mm-dd` para `dd/mm/aaaa`. A data é fatiada em vez de passar
 * por `new Date`, que interpretaria o texto como UTC e deslocaria o dia em
 * fusos negativos como o do Brasil.
 */
export function formatarData(data: string): string {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(data)
  if (!partes) return data
  const [, ano, mes, dia] = partes
  return `${dia}/${mes}/${ano}`
}

export function formatarDataHora(iso: string): string {
  const momento = new Date(iso)
  if (Number.isNaN(momento.getTime())) return iso
  const data = momento.toLocaleDateString('pt-BR')
  const hora = momento.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })
  return `${data} às ${hora}`
}

function minutosDoDia(hora: string): number | null {
  const partes = /^(\d{2}):(\d{2})$/.exec(hora)
  if (!partes) return null
  const horas = Number(partes[1])
  const minutos = Number(partes[2])
  if (horas > 23 || minutos > 59) return null
  return horas * 60 + minutos
}

/**
 * Duração em minutos entre início e fim. Reuniões que atravessam a meia-noite
 * são contadas somando um dia ao horário final.
 */
export function calcularDuracao(horaInicio: string, horaFim: string): number | null {
  const inicio = minutosDoDia(horaInicio)
  const fim = minutosDoDia(horaFim)
  if (inicio === null || fim === null) return null
  const bruta = fim - inicio
  return bruta < 0 ? bruta + 24 * 60 : bruta
}

export function formatarDuracao(minutos: number): string {
  const horas = Math.floor(minutos / 60)
  const resto = minutos % 60
  if (horas === 0) return `${resto}min`
  if (resto === 0) return `${horas}h`
  return `${horas}h ${String(resto).padStart(2, '0')}min`
}

export function pluralizar(quantidade: number, singular: string, plural: string): string {
  return `${quantidade} ${quantidade === 1 ? singular : plural}`
}

export function dataDeHoje(agora: Date = new Date()): string {
  const ano = agora.getFullYear()
  const mes = String(agora.getMonth() + 1).padStart(2, '0')
  const dia = String(agora.getDate()).padStart(2, '0')
  return `${ano}-${mes}-${dia}`
}
