import { motion } from "framer-motion";

export default function FloatingLove() {
  return (
    <>
      {[...Array(14)].map((_, i) => (
        <motion.span
          key={i}
          animate={{
            y: [0, -350],
            opacity: [0, 0.6, 0],
            scale: [0.6, 1.2]
          }}
          transition={{
            duration: 10 + Math.random() * 6,
            repeat: Infinity,
            delay: Math.random() * 6,
            ease: "easeOut"
          }}
          style={{
            position: "absolute",
            bottom: "-60px",
            left: `${Math.random() * 100}%`,
            fontSize: "18px",
            pointerEvents: "none",
            filter: "blur(0.3px)",
            opacity: 0.5
          }}
        >
          ❤️
        </motion.span>
      ))}
    </>
  );
}
