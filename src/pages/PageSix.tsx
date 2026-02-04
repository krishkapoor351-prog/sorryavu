import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const PageSix = () => {
  const [answered, setAnswered] = useState(false);

  const handleClick = () => {
    setAnswered(true);
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Soft glow effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-64 h-64 bg-rose/10 rounded-full blur-3xl"></div>
      </div>

      <AnimatePresence mode="wait">
        {!answered ? (
          <motion.div
            key="question"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-sm mx-auto text-center relative z-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              <span className="text-4xl mb-6 block">🌸</span>
              <h1 className="font-serif-elegant text-2xl text-foreground font-medium mb-8">
                One Honest Question
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mb-12"
            >
              <p className="font-body text-base text-foreground/80 leading-relaxed mb-2">
                After everything,
              </p>
              <p className="font-body text-base text-foreground/80 leading-relaxed mb-2">
                after honesty, love, and truth —
              </p>
              <p className="font-serif-elegant text-2xl text-rose-deep italic mt-6">
                Am I forgiven?
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="flex flex-col gap-4"
            >
              <Button
                onClick={handleClick}
                variant="romantic"
                size="lg"
                className="w-full"
              >
                Yes
              </Button>
              <Button
                onClick={handleClick}
                variant="romantic-outline"
                size="lg"
                className="w-full"
              >
                Yes, always
              </Button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="answer"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="max-w-sm mx-auto text-center relative z-10"
          >
            <motion.span 
              className="text-6xl mb-8 block"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💗
            </motion.span>
            
            <p className="font-serif-elegant text-xl text-rose-deep italic leading-relaxed mb-4">
              Thank you for choosing us.
            </p>
            <p className="font-body text-base text-foreground/80 leading-relaxed">
              I promise to choose you better, every day.
            </p>

            <motion.div 
              className="flex justify-center gap-3 mt-10 text-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <span className="animate-float">🌹</span>
              <span className="animate-float-slow">💗</span>
              <span className="animate-float">🌷</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PageSix;
