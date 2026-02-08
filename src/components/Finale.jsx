import { motion } from "framer-motion";
import FloatingLove from "./FloatingHearts";

export default function Finale() {
  return (
    <section
      className="scene finale"
      style={{ position: "relative", overflow: "hidden" }}
    >
      <FloatingLove />

      <motion.div
        initial={{ y: "100%" }}
        whileInView={{ y: "0%" }}
        transition={{ duration: 8, ease: "linear" }}
        style={{ textAlign: "center", position: "relative", zIndex: 2 }}
      >
        <p>Starring</p>
        <h2>You</h2>

        <p>Directed by</p>
        <h2>Me</h2>

        <p style={{ marginTop: "80px" }}>
          This story is just beginning.
        </p>
      </motion.div>
    </section>
  );
}
