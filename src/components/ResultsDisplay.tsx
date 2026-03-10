"use client";

import { motion } from 'framer-motion';
import type { SearchResult } from '../hooks/useSearch';

interface ResultsDisplayProps {
  results: SearchResult[];
  hasSearched: boolean;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100 },
  },
};

export default function ResultsDisplay({ results, hasSearched }: ResultsDisplayProps) {
  if (hasSearched && results.length === 0) {
    return (
      <motion.div
        className="w-full max-w-md mt-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 100 }}
      >
        <p className="text-white/50 text-lg">Aucun mot ne correspond à votre recherche.</p>
        <p className="text-white/30 text-sm mt-2">Essayez une description différente.</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="w-full max-w-md mt-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <h2 className="text-2xl font-bold mb-4 text-lavender tracking-tighter">Résultats</h2>
      <motion.ul className="space-y-4" variants={containerVariants}>
        {results.map((result, index) => (
          <motion.li
            key={index}
            className="bg-white/5 backdrop-blur-2xl p-6 rounded-3xl border border-white/10 shadow-lg"
            variants={itemVariants}
          >
            <h3 className="text-2xl font-bold text-white tracking-tighter">{result.mot}</h3>
            <p className="text-sm italic text-lavender mt-1">{result.nature}</p>
            <p className="text-white/60 text-sm mt-3 leading-relaxed">
              {result.definition.length > 150
                ? result.definition.slice(0, 147) + '…'
                : result.definition}
            </p>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}
