import { isValidLead } from '../../app/utils/validation'
export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event)
  if (body?.website) return { ok: true } // pot de miel anti-spam
  if (!isValidLead(body)) throw createError({ statusCode: 400, statusMessage: 'Nom ou e-mail invalide' })
  const { djangoApiUrl } = useRuntimeConfig(event)
  if (!djangoApiUrl) throw createError({ statusCode: 503, statusMessage: 'Service indisponible' })
  await $fetch('/leads/', { baseURL: djangoApiUrl, method: 'POST', body })
  return { ok: true }
})
