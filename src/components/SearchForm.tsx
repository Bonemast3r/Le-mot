'use client';

import { useState } from 'react';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface SearchFormProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export default function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <motion.form 
      onSubmit={handleSubmit} 
      className="relative w-full max-w-md"
      layout
    >
      {/* Glow Effect */}
      <motion.div 
        className="absolute -inset-0.5 bg-gradient-to-r from-neon-violet to-lavender rounded-3xl blur-lg opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"
        animate={{ opacity: isLoading ? 0.75 : 0.5, scale: isLoading ? 1.05 : 1 }}
        transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1.5 }}
      >
      </motion.div>

      <div className="relative flex items-center w-full bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-lg">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Décrivez ce que vous cherchez..."
          className="flex-grow w-full px-6 py-4 bg-transparent rounded-3xl focus:outline-none placeholder:text-white/40 tracking-tighter"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-neon-violet/50 hover:bg-neon-violet transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <LoaderCircle className="animate-spin h-6 w-6 text-white" />
          ) : (
            <ArrowRight className="h-6 w-6 text-white" />
          )}
        </button>
      </div>
    </motion.form>
  );
}
