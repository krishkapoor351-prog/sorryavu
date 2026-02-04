import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PageOne from "@/pages/PageOne";
import PageTwo from "@/pages/PageTwo";
import PageThree from "@/pages/PageThree";
import PageFour from "@/pages/PageFour";
import PageFive from "@/pages/PageFive";
import PageSix from "@/pages/PageSix";

const pages = [
  { component: PageOne, label: "Beginning" },
  { component: PageTwo, label: "Admiration" },
  { component: PageThree, label: "Love" },
  { component: PageFour, label: "Letter" },
  { component: PageFive, label: "Quotes" },
  { component: PageSix, label: "Question" },
];

const Index = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [currentPage]);

  const goToPage = (index: number) => {
    setDirection(index > currentPage ? 1 : -1);
    setCurrentPage(index);
  };

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setDirection(1);
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setDirection(-1);
      setCurrentPage(currentPage - 1);
    }
  };

  const PageComponent = pages[currentPage].component;

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0,
    }),
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Page content */}
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentPage}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.3 },
          }}
          className="min-h-screen"
        >
          <PageComponent />
        </motion.div>
      </AnimatePresence>

      {/* Navigation arrows */}
      <div className="fixed bottom-24 left-0 right-0 flex justify-between px-4 z-50">
        <motion.button
          onClick={prevPage}
          className={`w-12 h-12 rounded-full bg-cream/80 backdrop-blur-sm shadow-soft flex items-center justify-center transition-opacity ${
            currentPage === 0 ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft className="w-5 h-5 text-rose-deep" />
        </motion.button>

        <motion.button
          onClick={nextPage}
          className={`w-12 h-12 rounded-full bg-cream/80 backdrop-blur-sm shadow-soft flex items-center justify-center transition-opacity ${
            currentPage === pages.length - 1 ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronRight className="w-5 h-5 text-rose-deep" />
        </motion.button>
      </div>

      {/* Page indicators */}
      <div className="fixed bottom-8 left-0 right-0 flex justify-center gap-2 z-50">
        {pages.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => goToPage(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentPage
                ? "bg-rose w-6"
                : "bg-rose/30 hover:bg-rose/50"
            }`}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </div>
  );
};

export default Index;
