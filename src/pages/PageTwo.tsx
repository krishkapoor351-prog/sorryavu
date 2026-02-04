import { motion } from "framer-motion";
import FloatingPetals from "@/components/FloatingPetals";

const PageTwo = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-warm px-6 py-12 relative overflow-hidden">
      <FloatingPetals count={6} />
      
      {/* Floral decorations */}
      <div className="absolute top-4 right-4 text-3xl opacity-40 animate-float">🌹</div>
      <div className="absolute top-20 left-4 text-2xl opacity-30 animate-float-slow">🌷</div>
      <div className="absolute bottom-32 right-8 text-2xl opacity-30 animate-float">🌸</div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-sm mx-auto relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-10">
          <span className="text-4xl mb-4 block">🌹</span>
          <h1 className="font-serif-elegant text-3xl text-rose-deep font-medium">
            Everything I Admire About You
          </h1>
        </motion.div>

        <div className="space-y-6 font-body text-foreground/85 leading-relaxed">
          <motion.p variants={itemVariants} className="text-base">
            I admire you in ways that words still struggle to hold.
            I admire how you exist so effortlessly, yet leave such a deep mark on everything around you.
          </motion.p>

          <motion.p variants={itemVariants} className="text-base">
            I admire your smile — not just how it looks, but how it feels.
            It has this quiet power, like it can calm storms without even trying.
          </motion.p>

          <motion.p variants={itemVariants} className="text-base">
            I admire your strength, especially the kind you don't show loudly.
            <br />
            The way you keep going.
            <br />
            The way you care.
            <br />
            The way you feel deeply in a world that often doesn't deserve that softness.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="py-6 px-4 bg-petal/50 rounded-lg shadow-petal my-8"
          >
            <p className="font-serif-elegant text-lg text-rose italic text-center">
              You remind me of roses — beautiful, meaningful, timeless.
              <br />
              Not because they're perfect, but because they're real.
            </p>
          </motion.div>

          <motion.p variants={itemVariants} className="text-base">
            And you're like lilies too — gentle, pure, calming, carrying a kind of peace that stays long after the moment passes.
          </motion.p>

          <motion.p variants={itemVariants} className="text-base">
            I admire the way you make ordinary moments feel special just by being there.
            I admire how loving you are, even when it costs you.
          </motion.p>

          <motion.p 
            variants={itemVariants}
            className="font-serif-elegant text-xl text-rose-deep text-center pt-8 italic"
          >
            You are not just someone I love.
            <br />
            You are someone I deeply, genuinely admire.
          </motion.p>
        </div>

        <motion.div 
          variants={itemVariants}
          className="flex justify-center gap-4 mt-10 text-2xl opacity-50"
        >
          <span className="animate-float">🌹</span>
          <span className="animate-float-slow">🌷</span>
          <span className="animate-float">🌹</span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PageTwo;
