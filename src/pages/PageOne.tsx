import { motion } from "framer-motion";
import FloatingPetals from "@/components/FloatingPetals";

const PageOne = () => {
  return (
    <div className="min-h-screen bg-gradient-blush flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      <FloatingPetals count={8} />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="max-w-sm mx-auto text-center relative z-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.2 }}
          className="font-serif-elegant text-xl text-foreground/90 italic leading-relaxed mb-8"
        >
          Some people enter your life quietly…
          <br />
          and somehow become the loudest part of your heart.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1.2 }}
          className="font-body text-base text-foreground/80 leading-relaxed mb-8"
        >
          You didn't just become a part of my days,
          <br />
          you became the feeling behind them.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1.2 }}
          className="font-body text-base text-foreground/80 leading-relaxed mb-8"
        >
          Every moment with you feels familiar and new at the same time,
          <br />
          like something my soul already knew before I did.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 1.5 }}
          className="mt-12"
        >
          <p className="font-serif-elegant text-lg text-rose italic mb-4">
            This little space on the internet exists for one reason only —
          </p>
          <p className="font-handwritten text-4xl text-rose-deep">
            you.
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.5, duration: 1.5 }}
          className="font-body text-sm text-muted-foreground mt-12 leading-relaxed"
        >
          Take your time here.
          <br />
          This is where my heart speaks gently, honestly, and only for you.
        </motion.p>
      </motion.div>

      {/* Decorative elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 1, duration: 2 }}
        className="absolute top-10 left-4 text-5xl"
      >
        🌸
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 1.5, duration: 2 }}
        className="absolute bottom-20 right-4 text-4xl"
      >
        🌸
      </motion.div>
    </div>
  );
};

export default PageOne;
