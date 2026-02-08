import { motion } from "framer-motion";

export default function ScrollHint() {
  return (
    <div style={styles.container}>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 2 }}
        style={styles.text}
      >
        Scroll to Begin
      </motion.span>
      
      <div style={styles.mouseTrack}>
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            opacity: [0, 1, 0] 
          }}
          transition={{ 
            duration: 2.5, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          style={styles.shuttle}
        />
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: "absolute",
    bottom: "50px",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "15px",
    pointerEvents: "none",
    zIndex: 10,
  },
  text: {
    fontSize: "10px",
    letterSpacing: "0.5em",
    textTransform: "uppercase",
    color: "rgba(230, 213, 184, 0.5)", // Muted gold
    fontFamily: "'Inter', sans-serif",
    fontWeight: "300",
  },
  mouseTrack: {
    width: "1px",
    height: "40px",
    background: "linear-gradient(to bottom, rgba(230, 213, 184, 0.3), transparent)",
    position: "relative",
    overflow: "hidden",
  },
  shuttle: {
    width: "1px",
    height: "15px",
    background: "#e6d5b8", // Bright gold
    boxShadow: "0 0 10px #e6d5b8",
  }
};