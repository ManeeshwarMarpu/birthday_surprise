import { motion } from "framer-motion";

const photos = [
  "/images/bh-1.jpeg", "/images/bh-2.jpeg", 
  "/images/bh-3.jpeg", "/images/bh-4.jpeg"
];

export default function PhotoMemories() {
  return (
    <div style={styles.galleryGrid}>
      {photos.map((src, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8, rotate: i % 2 === 0 ? -5 : 5 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: i * 0.2 }}
          viewport={{ once: true }}
          style={styles.photoFrame}
        >
          <img src={src} style={styles.img} alt="Memory" />
          <div style={styles.photoOverlay} />
        </motion.div>
      ))}
    </div>
  );
}

const styles = {
  galleryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "20px",
    padding: "40px",
    width: "100%",
    maxWidth: "900px"
  },
  photoFrame: {
    position: "relative",
    border: "10px solid #fff",
    boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
    overflow: "hidden",
    aspectRatio: "4/5"
  },
  img: { width: "100%", height: "100%", objectFit: "cover" },
  photoOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to top, rgba(0,0,0,0.3), transparent)"
  }
};