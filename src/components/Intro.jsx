import { motion } from "framer-motion";

import ScrollHint from "./ScrollHint";

export default function Intro() {
  return (
    <section className="scene intro">
      <motion.h1
  initial={{ opacity: 0, scale: 0.9, filter: "blur(20px)" }}
  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
  transition={{ duration: 3, ease: "easeOut" }}
  style={{ fontSize: "4rem" }}
>
  Happy Birthday ❤️
</motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 2 }}
      >
        This is not a website.  
        This is a feeling.
        <ScrollHint />
      </motion.p>
    </section>
  );
}

