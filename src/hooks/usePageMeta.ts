import { useEffect } from 'react';
import { STORE_CONFIG } from '../config';

/** Updates document title and meta description per route for basic SEO. */
export function usePageMeta(title: string, description?: string): void {
  useEffect(() => {
    document.title = title.includes(STORE_CONFIG.brandName)
      ? title
      : `${title} — ${STORE_CONFIG.brandName}`;

    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }
  }, [title, description]);
}
