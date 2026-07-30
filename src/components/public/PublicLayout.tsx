import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { motion, AnimatePresence } from 'motion/react';

export const PublicLayout = ({ children, setView }: { children: React.ReactNode, setView: (v: string) => void }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar setView={setView} />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer setView={setView} />
    </div>
  );
};
