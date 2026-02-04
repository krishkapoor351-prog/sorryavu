import { motion } from "framer-motion";

const PageFour = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.5,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-letter px-4 py-8 relative overflow-hidden">
      {/* Paper texture overlay */}
      <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]"></div>
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-sm mx-auto relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-8">
          <span className="text-3xl mb-3 block">✉️</span>
          <h1 className="font-serif-elegant text-2xl text-rose-deep font-medium">
            A Letter From My Heart
          </h1>
        </motion.div>

        {/* Letter container */}
        <motion.div 
          variants={itemVariants}
          className="bg-cream/80 rounded-lg p-6 shadow-soft border border-champagne/30 relative"
        >
          {/* Decorative corner */}
          <div className="absolute top-2 right-2 text-lg opacity-30">🌹</div>
          
          <div className="font-handwritten text-xl text-foreground/90 leading-relaxed space-y-5">
            <motion.p variants={itemVariants}>
              My love,
            </motion.p>

            <motion.p variants={itemVariants}>
              I know I hurt you, and I want you to know this clearly —
              <span className="text-rose-deep font-semibold"> your feelings matter.</span>
              <br />
              Every single one of them.
            </motion.p>

            <motion.p variants={itemVariants}>
              I'm sorry for the moments where I failed to show up the way you deserved.
              Sorry for the words I didn't say right,
              and the care I didn't show clearly enough.
            </motion.p>

            <motion.p variants={itemVariants}>
              I never want to be the reason your heart feels heavy.
              <br />
              <span className="text-rose italic">I want to be the place it rests.</span>
            </motion.p>

            <motion.p variants={itemVariants}>
              This isn't just an apology —
              it's a promise to be more aware, more patient, and more present.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="py-4 text-center"
            >
              <p>
                If I could give you something right now, it would be a field of roses to show how deeply I love you,
              </p>
              <div className="flex justify-center gap-2 my-3 text-xl">
                🌹🌹🌹
              </div>
              <p>
                and lilies to remind you that my intentions with you are pure and sincere.
              </p>
              <div className="flex justify-center gap-2 my-3 text-xl">
                🌷🌷🌷
              </div>
            </motion.div>

            <motion.p variants={itemVariants}>
              I love you, not just for who you are,
              <br />
              but for who I become when I'm loving you the right way.
            </motion.p>

            <motion.div variants={itemVariants} className="pt-4 text-right">
              <p className="text-rose-deep">Always choosing you,</p>
              <p className="text-rose-deep italic">with all my heart.</p>
            </motion.div>
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="flex justify-center mt-8 text-2xl opacity-40"
        >
          <span className="animate-float-slow">💌</span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PageFour;
