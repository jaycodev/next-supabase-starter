import 'server-only'
import { revalidatePath, revalidateTag } from 'next/cache'
import { allSiteTags, type CacheTag } from '@/lib/cache-tags'

/** Call it from a Server Action or Route Handler that has already checked the user. */
export function revalidateSiteCache(tags?: CacheTag[]) {
  const toInvalidate = tags && tags.length > 0 ? tags : allSiteTags
  for (const tag of toInvalidate) revalidateTag(tag, 'max')
  revalidatePath('/', 'layout')
}
