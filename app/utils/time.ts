/**
 * Heure du Cameroun (UTC+1 toute l'année, pas d'heure d'été).
 * Utilisé par le formulaire de consultation ET par le serveur : même règle des deux côtés.
 */
const WAT_OFFSET_MS = 60 * 60_000

/** Date du jour au Cameroun, « AAAA-MM-JJ » (la date UTC serait décalée d'un jour la nuit). */
export function todayInCameroon(now = Date.now()): string {
  return new Date(now + WAT_OFFSET_MS).toISOString().slice(0, 10)
}

/**
 * Un créneau « AAAA-MM-JJ » + « HH:MM » est-il réel, pas déjà passé, et dans l'année qui vient ?
 * Refuse 2026-99-99, 25:61, le 30 février et toute date passée.
 */
export function isValidSlot(date: string, time: string, now = Date.now()): boolean {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
  const t = /^(\d{2}):(\d{2})$/.exec(time)
  if (!d || !t) return false
  const [y, mo, da, h, mi] = [d[1], d[2], d[3], t[1], t[2]].map(Number) as [number, number, number, number, number]
  if (h > 23 || mi > 59) return false
  const utc = new Date(Date.UTC(y, mo - 1, da, h, mi))
  // Si le mois ou le jour dépasse (30 février, mois 13…), JavaScript « déborde » : on détecte l'écart
  if (utc.getUTCFullYear() !== y || utc.getUTCMonth() !== mo - 1 || utc.getUTCDate() !== da) return false
  const instant = utc.getTime() - WAT_OFFSET_MS // l'heure saisie est une heure du Cameroun
  return instant >= now && instant <= now + 365 * 24 * 3_600_000
}
