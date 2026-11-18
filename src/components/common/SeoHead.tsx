import { useEffect } from 'react';

export interface SeoHeadProps {
  title?: string;
  description?: string;
}

export function SeoHead({
  title = 'Anantrang — From the city of weavers to your home',
  description = 'Origin-certified Indian heritage crafts direct from master makers with zero middlemen.',
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title.includes('Anantrang') ? title : `${title} | Anantrang`;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
