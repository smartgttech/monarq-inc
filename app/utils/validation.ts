export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
export const isValidLead = (b: Record<string, unknown> | undefined) => Boolean(String(b?.name ?? '').trim()) && isEmail(String(b?.email ?? ''))
