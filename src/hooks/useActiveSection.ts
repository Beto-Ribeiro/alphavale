import { useEffect, useState } from 'react';
import type { NavSectionId } from '../types/property';

const SECTION_IDS: NavSectionId[] = ['inicio', 'catalogo', 'contato'];

export function useActiveSection(overrideSection?: NavSectionId | null): NavSectionId {
  const [observed, setObserved] = useState<NavSectionId>('inicio');

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }

        let bestId: NavSectionId = 'inicio';
        let bestRatio = -1;

        for (const id of SECTION_IDS) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestRatio > 0.05) {
          setObserved(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -35% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return overrideSection ?? observed;
}
