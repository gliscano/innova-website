import { catalogData } from './catalogData'

/**
 * Destacados del catálogo y su orden, leídos de `catalogData` y no de la carpeta cacheada de
 * Cloudinary (`getCachedFolders` vive 24 h): así un cambio de temporada se ve apenas se publica.
 */

const DEFAULT_RANK = 50

/** Posición del destacado, o `null` si la carpeta no es destacada. */
export function featuredRank(folderName: string): number | null {
  const item = catalogData.find((c) => c.category === folderName)
  if (!item?.featured) return null
  return item.featuredRank ?? DEFAULT_RANK
}

export function isFeatured(folderName: string): boolean {
  return featuredRank(folderName) !== null
}

/** Destacados en su orden: por `featuredRank` y, a igual posición, alfabético. */
export function sortFeatured<T extends { folderName: string; title: string }>(folders: T[]): T[] {
  return folders
    .filter((f) => isFeatured(f.folderName))
    .sort((a, b) => featuredRank(a.folderName)! - featuredRank(b.folderName)! || a.title.localeCompare(b.title, 'es'))
}
