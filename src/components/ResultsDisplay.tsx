"use client";

import { motion } from 'framer-motion';

interface ResultsDisplayProps {
  results: string[];
}

export default function ResultsDisplay({ results }: ResultsDisplayProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Apparition en cascade
      },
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

  return (
    <motion.div 
      className="w-full max-w-md mt-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <h2 className="text-2xl font-bold mb-4 text-lavender tracking-tighter">Résultats</h2>
      <motion.ul 
        className="space-y-4"
        variants={containerVariants}
      >
        {results.map((result, index) => (
          <motion.li 
            key={index} 
            className="bg-white/5 backdrop-blur-2xl p-6 rounded-3xl border border-white/10 shadow-lg"
            variants={itemVariants}
          >
            {result} 
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}
