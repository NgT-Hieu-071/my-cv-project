import { motion } from "framer-motion";

const FadeIn = ({ children, delay = 0, direction = "up" }) => {
  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        y: direction === "up" ? 50 : (direction === "down" ? -50 : 0),
        x: direction === "left" ? 50 : (direction === "right" ? -50 : 0)
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        x: 0 
      }}
      viewport={{ once: true, margin: "-50px" }} // Hiệu ứng chạy 1 lần khi cuộn tới
      transition={{ 
        duration: 0.6, 
        delay: delay, 
        type: "spring", 
        stiffness: 50 
      }}
    >
      {children}
    </motion.div>
  );
};

export default FadeIn;