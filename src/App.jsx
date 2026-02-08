import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

import StartScreen from "./components/StartScreen";
import Intro from "./components/Intro";
import Story from "./components/Story";
import LoveLetter from "./components/LoveLetter";
import Finale from "./components/Finale";
import BackgroundMusic from "./components/BackgroundMusic";
import PhotoMemories from "./components/PhotoStills"; 
import LightOrbs from "./components/LightOrbs";
import ScrollHint from "./components/ScrollHint";

export default function App() {
  const [started, setStarted] = useState(false);
  const [isAtLetter, setIsAtLetter] = useState(false);

  useEffect(() => {
    if (started) {
      window.scrollTo(0, 0);
    }
  }, [started]);

  return (
    <div style={styles.masterWrapper}>
      <div style={styles.grain} />
      <LightOrbs />

      <AnimatePresence mode="wait">
        {!started ? (
          <StartScreen key="start" onStart={() => setStarted(true)} />
        ) : (
          <motion.main
            key="experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="hide-scrollbar" // Add this to your index.css to hide scrollbar
            style={styles.mainContainer}
          >
            <BackgroundMusic started={started} isAtLetter={isAtLetter} />

            <section style={styles.snapSection}><Intro /><ScrollHint /></section>
            
            {/* Story usually needs more height for its inner parallax */}
            <section style={styles.snapSection}><Story /></section>

            <section style={styles.snapSection}><PhotoMemories /></section>

            <motion.section 
              style={styles.snapSection}
              onViewportEnter={() => setIsAtLetter(true)}
              onViewportLeave={() => setIsAtLetter(false)}
            >
              <LoveLetter />
            </motion.section>

            <section style={styles.snapSection}><Finale /></section>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

const styles = {
  masterWrapper: {
    backgroundColor: "#050505",
    width: "100vw",
    height: "100vh",
    position: "fixed", // Keeps the background static
    top: 0,
    left: 0,
    overflow: "hidden",
  },
  mainContainer: {
    height: "100vh",
    overflowY: "auto",
    scrollSnapType: "y mandatory",
    scrollBehavior: "smooth",
    position: "relative",
    zIndex: 5,
  },
  snapSection: {
    height: "100vh",
    width: "100%",
    scrollSnapAlign: "start",
    scrollSnapStop: "always",
    position: "relative",
  },
  grain: {
    position: "fixed",
    inset: 0,
    opacity: 0.05,
    backgroundImage: `url('https://grainy-gradients.vercel.app/noise.svg')`,
    pointerEvents: "none",
    zIndex: 99,
  },
};