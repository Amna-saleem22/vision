import { motion } from "framer-motion";

const ScrollIndicator = () => {
  return (
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="scroll-indicator"
    >
      <div className="scroll-indicator-box" />
    </motion.div>
  );
};

export default ScrollIndicator;