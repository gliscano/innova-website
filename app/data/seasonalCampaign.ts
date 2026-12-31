import { catalogHref } from '@/app/lib/siteUrl'

const folderName = 'Escolar'

export const seasonalCampaign = {
  folderName,
  title: 'Vuelta a Clases 2027',
  href: catalogHref(folderName),
  image: '/images/innova/escolar/vuelta-a-clases-2027.webp',
} as const

/** Usa el conteo actual si el catálogo está disponible; no hardcodea una cantidad. */
export function seasonalCampaignSubtitle(count?: number) {
  if (!count || count <= 0) return 'Temporada · en el catálogo'
  const rounded = Math.floor((count - 1) / 10) * 10
  const label = rounded >= 10 ? `+${rounded}` : `${count}`
  return `Temporada · ${label} diseños`
}
