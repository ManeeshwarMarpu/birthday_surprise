import { motion } from "framer-motion";

const storyLines = [
  "The day we met.",
  "The laughs we never planned.",
  "The silence that felt safe.",
  "The love that stayed."
];

export default function Story() {
  return (
    <div style={styles.container}>
      {storyLines.map((text, i) => (
        <motion.h2
          key={i}
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ 
            duration: 1.5, 
            delay: i * 0.8, // Staggers each line automatically
            ease: "easeOut" 
          }}
          viewport={{ once: true }}
          style={styles.text}
        >
          {text}
        </motion.h2>
      ))}
    </div>
  );
}

const styles = {
  container: {
    height: "100%",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "2rem",
    background: "radial-gradient(circle, rgba(20,10,15,1) 0%, rgba(0,0,0,1) 100%)",
  },
  text: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(1.2rem, 3vw, 2.5rem)",
    color: "#e0d3c1",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    margin: 0,
    textAlign: "center"
  }
};