"use client";

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SearchForm from '../components/SearchForm';
import ResultsDisplay from '../components/ResultsDisplay';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (query: string) => {
    if (!query) return;
    setIsLoading(true);
    setHasSearched(true);
    setResults([]);

    await new Promise(resolve => setTimeout(resolve, 1500));

    const fakeResults = [
      `Résultat pour "${query}" 1`,
      `Résultat pour "${query}" 2`,
      `Résultat pour "${query}" 3`,
    ];

    setResults(fakeResults);
    setIsLoading(false);
  };

  return (
    <motion.main 
      className="flex min-h-screen flex-col items-center p-4 sm:p-24"
      animate={{ justifyContent: hasSearched ? 'flex-start' : 'center' }}
      transition={{ type: 'spring', damping: 20, stiffness: 80 }}
    >
      <div className="w-full max-w-md">
        <AnimatePresence>
          {!hasSearched && (
            <motion.div
              key="title"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h1 className="text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-neon-violet to-lavender">
                LeMot
              </h1>
              <p className="text-xl text-white/70 mt-4">Retrouvez un mot à partir d'une description floue.</p>
            </motion.div>
          )}
        </AnimatePresence>

        <SearchForm onSearch={handleSearch} isLoading={isLoading} />
        
        <AnimatePresence>
          {hasSearched && (
            <motion.div 
              key="results"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ type: 'spring', damping: 15, stiffness: 100, delay: 0.2 }}
            >
              {results.length > 0 && <ResultsDisplay results={results} />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.main>
  );
}
