import { motion } from "framer-motion";

export default function StartScreen({ onStart }) {
  return (
    <div style={styles.wrapper}>
      {/* Moving background */}
      <div style={styles.bg} />
      <div style={styles.vignette} />
      <div style={styles.grain} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        style={styles.center}
      >
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 0.6 }}
          style={styles.title}
        >
          For You
        </motion.h1>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          transition={{ delay: 2.2, duration: 1.2 }}
          style={styles.line}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 3, duration: 1.5 }}
          style={styles.subtitle}
        >
          A small film made with love
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.2, duration: 1 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          style={styles.button}
        >
          Begin
        </motion.button>
      </motion.div>
    </div>
  );
}

const styles = {
  wrapper: {
    position: "fixed",
    inset: 0,
    background: "black",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },

  bg: {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(circle at top, #2b0f1a 0%, #000 65%)",
    animation: "bgPulse 12s ease-in-out infinite alternate"
  },

  vignette: {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(circle, transparent 40%, rgba(0,0,0,0.85) 100%)"
  },

  grain: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "url('https://grainy-gradients.vercel.app/noise.svg')",
    opacity: 0.06,
    pointerEvents: "none"
  },

  center: {
    position: "relative",
    zIndex: 2,
    textAlign: "center",
    color: "#e6d5b8",
    padding: "40px"
  },

  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(3.5rem, 7vw, 6rem)",
    fontWeight: 300,
    letterSpacing: "0.12em",
    margin: 0
  },

  line: {
    height: "1px",
    background: "#e6d5b8",
    margin: "32px auto"
  },

  subtitle: {
    fontSize: "0.9rem",
    letterSpacing: "0.3em",
    textTransform: "uppercase"
  },

  button: {
    marginTop: "80px",
    padding: "14px 52px",
    background: "transparent",
    border: "1px solid rgba(230,213,184,0.6)",
    color: "#e6d5b8",
    letterSpacing: "0.3em",
    textTransform: "uppercase",
    fontSize: "0.85rem",
    cursor: "pointer"
  }
};
