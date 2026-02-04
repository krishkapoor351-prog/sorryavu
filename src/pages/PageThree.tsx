import { motion } from "framer-motion";
import FloatingPetals from "@/components/FloatingPetals";

const PageThree = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.4,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-petal via-blush to-cream px-6 py-12 relative overflow-hidden">
      <FloatingPetals count={10} />
      
      {/* Animated heart */}
      <motion.div 
        className="absolute top-8 left-1/2 -translate-x-1/2 text-4xl"
        animate={{ scale: [1, 1.1, 1, 1.1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        💗
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-sm mx-auto pt-16 relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-10">
          <h1 className="font-serif-elegant text-3xl text-rose-deep font-medium">
            How Much I Love You
          </h1>
        </motion.div>

        <div className="space-y-6 font-body text-foreground/85 leading-relaxed">
          <motion.p variants={itemVariants} className="text-base">
            Loving you is not loud.
            <br />
            It's steady.
            <br />
            It's choosing you in the quiet moments, not just the happy ones.
          </motion.p>

          <motion.p variants={itemVariants} className="text-base">
            I love you in the way I think about you when nothing reminds me to.
            In the way your presence feels like comfort, not effort.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="py-5 px-4 bg-rose/10 rounded-lg shadow-soft my-6 border border-rose/20"
          >
            <p className="font-serif-elegant text-lg text-rose-deep text-center italic">
              My love for you is not about perfection.
              <br />
              It's about growth.
              <br />
              It's about staying.
            </p>
          </motion.div>

          <motion.p variants={itemVariants} className="text-base">
            I want to be someone who protects your heart, not hurts it.
            Someone who listens better, understands deeper, and loves more gently.
          </motion.p>

          <motion.div variants={itemVariants} className="py-4">
            <p className="text-base mb-4">
              If love were flowers, mine for you would never be just one kind.
            </p>
            <div className="flex justify-center gap-6 text-2xl mb-4">
              <span className="animate-float">🌹</span>
              <span className="animate-float-slow">🌷</span>
              <span className="animate-float">🌸</span>
            </div>
            <p className="font-serif-elegant text-center text-rose italic">
              It would be roses for passion,
              <br />
              lilies for peace,
              <br />
              and everything in between for all the feelings I haven't learned how to name yet.
            </p>
          </motion.div>

          <motion.p 
            variants={itemVariants}
            className="text-base pt-4"
          >
            I don't love you because it's easy.
            <br />
            I love you because it's real.
          </motion.p>

          <motion.p 
            variants={itemVariants}
            className="font-serif-elegant text-xl text-rose-deep text-center pt-6 italic"
          >
            And real love chooses again and again — even after mistakes.
          </motion.p>
        </div>

        <motion.div 
          variants={itemVariants}
          className="flex justify-center mt-10"
        >
          <motion.span 
            className="text-5xl"
            animate={{ scale: [1, 1.15, 1, 1.15, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
          >
            💗
          </motion.span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PageThree;
