import { motion } from "framer-motion";

const quotes = [
  { text: "You are the reason I believe in love.", author: "Jungkook" },
  { text: "Soft love is still powerful.", author: "Tam Kaur" },
  { text: "I see beauty in the way you exist.", author: "Lana Del Rey" },
  { text: "Tum meri favorite feeling ho.", author: "Geet, Jab We Met" },
  { text: "I would choose you, in every lifetime.", author: "Laila Majnu" },
  { text: "You're my person.", author: "Modern Family" },
  { text: "Love is staying, even when it's hard.", author: "" },
];

const PageFive = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.6,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-dark-romantic px-6 py-12 relative overflow-hidden">
      {/* Starry background effect */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-champagne/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-sm mx-auto relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-10">
          <span className="text-3xl mb-3 block">✨</span>
          <h1 className="font-serif-elegant text-2xl text-champagne font-medium">
            Words That Remind Me of You
          </h1>
        </motion.div>

        <div className="space-y-8">
          {quotes.map((quote, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center"
            >
              <p className="font-serif-elegant text-lg text-cream/90 italic leading-relaxed mb-2">
                "{quote.text}"
              </p>
              {quote.author && (
                <p className="font-body text-sm text-champagne/70">
                  — {quote.author}
                </p>
              )}
              {index < quotes.length - 1 && (
                <div className="flex justify-center mt-6">
                  <div className="w-8 h-[1px] bg-champagne/20"></div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div 
          variants={itemVariants}
          className="flex justify-center gap-4 mt-12 text-xl"
        >
          <motion.span 
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✨
          </motion.span>
          <motion.span 
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          >
            💫
          </motion.span>
          <motion.span 
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          >
            ✨
          </motion.span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PageFive;
