
function normalizeCode(code: string): string {
  return code
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('fr-CA')
    .replace(/[^a-z0-9]/g, '')
}

export function getProgressStyle(code: string): {
  color: string
  colibri: boolean
} {
  const normalized = normalizeCode(code)

  const colors: Record<string, string> = {
    nature: '#029883',
    orientation: '#30449e',
    expression: '#cf0c07',
    pleinair: '#3b6b30',
    securite: '#5a3572',
    sport: '#f97c12',
    technique: '#b38b77',
    oplegerfixe: '#be008a',
    oplourd: '#25b3b9',
    oplegeritinerant: '#0f54db',
  }

  if (normalized.includes('colibri')) {
    return { color: '#4e3892', colibri: true }
  }

  return {
    color: colors[normalized] ?? '#68766e',
    colibri: false,
  }
}
