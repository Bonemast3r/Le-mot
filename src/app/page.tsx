"use client";

import { AnimatePresence, motion } from 'framer-motion';
import SearchForm from '../components/SearchForm';
import ResultsDisplay from '../components/ResultsDisplay';
import { useSearch } from '../hooks/useSearch';

export default function Home() {
  const { results, loading, hasSearched, search } = useSearch();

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

        <SearchForm onSearch={search} isLoading={loading} />

        <AnimatePresence>
          {hasSearched && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ type: 'spring', damping: 15, stiffness: 100, delay: 0.2 }}
            >
              <ResultsDisplay results={results} hasSearched={hasSearched} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.main>
  );
}
