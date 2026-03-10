"use client";

import { useState, useCallback } from 'react';
import mockData from '../lib/mock-data.json';

export interface SearchResult {
  mot: string;
  nature: string;
  definition: string;
}

interface UseSearchReturn {
  results: SearchResult[];
  loading: boolean;
  error: string | null;
  hasSearched: boolean;
  search: (query: string) => Promise<void>;
}

function scoreEntry(entry: { mot: string; nature: string; definition: string; tags: string[] }, query: string): number {
  const terms = query.toLowerCase().split(/\s+/).filter(t => t.length > 2);
  if (terms.length === 0) return 0;

  let score = 0;
  const mot = entry.mot.toLowerCase();
  const def = entry.definition.toLowerCase();
  const tags = entry.tags.map(t => t.toLowerCase());

  for (const term of terms) {
    if (mot.includes(term)) score += 10;
    if (tags.some(tag => tag.includes(term) || term.includes(tag))) score += 5;
    if (def.includes(term)) score += 2;
  }

  return score;
}

export function useSearch(): UseSearchReturn {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const search = useCallback(async (query: string) => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);
    setResults([]);

    // Simulated async delay (replace with real API call later, e.g. Firebase Function)
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
      const scored = mockData
        .map(entry => ({ entry, score: scoreEntry(entry, query) }))
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map(({ entry }) => ({
          mot: entry.mot,
          nature: entry.nature,
          definition: entry.definition,
        }));

      setResults(scored);
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { results, loading, error, hasSearched, search };
}
