import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

const lines = [
  "My Love,", "",
  "From the moment you walked into my life,",
  "everything began to feel warmer… quieter… right.", "",
  "You are my calm on loud days,",
  "my smile when no one is watching,",
  "and my strength when I forget my own.", "",
  "Happy Birthday ❤️", "",
  "— Always yours"
];

export default function LoveLetter({ onEnter }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) onEnter?.("letter"); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [onEnter]);

  return (
    <section ref={ref} className="scene" style={styles.letterScene}>
      {/* Cinematic Depth Shadows */}
      <div style={styles.ambientGlow} />

      <motion.div
        initial={{ opacity: 0, rotateX: 20, scale: 0.9, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, rotateX: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true }}
        style={styles.paper}
      >
        <div style={styles.innerShadow} />
        
        {lines.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, x: -10, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{
              delay: 1.5 + (i * 0.4), // Starts after the paper unfolds
              duration: 2,
              ease: "easeOut"
            }}
            viewport={{ once: true }}
            style={{
              ...styles.text,
              color: line.includes("Birthday") ? "#c5a358" : "#2a1b1b"
            }}
          >
            {line || "\u00A0"}
          </motion.p>
        ))}
      </motion.div>
    </section>
  );
}

const styles = {
  letterScene: {
    perspective: "2000px",
    background: "radial-gradient(circle, #1a0f14 0%, #000 100%)",
    width: "100%", height: "100%",
    display: "flex", alignItems: "center", justifyContent: "center"
  },
  ambientGlow: {
    position: "absolute",
    width: "600px", height: "600px",
    background: "radial-gradient(circle, rgba(197, 163, 88, 0.05) 0%, transparent 70%)",
    pointerEvents: "none"
  },
  paper: {
    background: "linear-gradient(135deg, #fdfaf3 0%, #f4eee1 100%)",
    padding: "60px",
    width: "90%",
    maxWidth: "600px",
    position: "relative",
    boxShadow: "0 50px 100px rgba(0,0,0,0.8), inset 0 0 80px rgba(0,0,0,0.05)",
    transformStyle: "preserve-3d",
    borderRadius: "2px"
  },
  innerShadow: {
    position: "absolute",
    inset: 0,
    boxShadow: "inset 0 0 100px rgba(224, 211, 193, 0.5)",
    pointerEvents: "none"
  },
  text: {
    fontFamily: "'Great Vibes', cursive",
    fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)",
    lineHeight: "1.6",
    margin: 0,
    textShadow: "1px 1px 1px rgba(0,0,0,0.05)"
  }
};