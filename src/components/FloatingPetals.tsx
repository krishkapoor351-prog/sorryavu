import { motion } from "framer-motion";

interface FloatingPetalsProps {
  count?: number;
}

const FloatingPetals = ({ count = 6 }: FloatingPetalsProps) => {
  const petals = ["🌸", "🌹", "🌷", "💮"];
  
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(count)].map((_, i) => {
        const petal = petals[i % petals.length];
        const size = 16 + Math.random() * 12;
        const startX = Math.random() * 100;
        const duration = 12 + Math.random() * 8;
        const delay = Math.random() * 10;
        
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${startX}%`,
              top: -20,
              fontSize: size,
            }}
            animate={{
              y: ["0vh", "110vh"],
              x: [0, Math.sin(i) * 50, 0],
              rotate: [0, 360],
              opacity: [0, 0.6, 0.6, 0],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              delay: delay,
              ease: "linear",
            }}
          >
            {petal}
          </motion.div>
        );
      })}
    </div>
  );
};

export default FloatingPetals;
