import { useEffect } from 'react'
import { SITE_URL } from '../site'

// Prerendered HTML already carries the right head. This keeps it right after in-app navigation.
export function useSeo({ title, description }, path) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + path)
  }, [title, description, path])
}
