import { motion } from "framer-motion";

export default function LightOrbs() {
  return (
    <>
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -200],
            opacity: [0, 0.4, 0],
            scale: [0.8, 1.4]
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
          style={{
            position: "absolute",
            bottom: "-100px",
            left: `${Math.random() * 100}%`,
            width: "12px",
            height: "12px",
            background: "rgba(255,255,255,0.25)",
            borderRadius: "50%",
            filter: "blur(6px)",
            pointerEvents: "none"
          }}
        />
      ))}
    </>
  );
}
