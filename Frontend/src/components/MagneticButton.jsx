import { useRef } from "react";
import { motion } from "framer-motion";

export default function MagneticButton({ children }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const { left, top, width, height } =
      ref.current.getBoundingClientRect();

    const x = e.clientX - (left + width / 2);
    const y = e.clientY - (top + height / 2);

    ref.current.style.transform =
      `translate(${x * 0.2}px, ${y * 0.2}px)`;
  };

  const reset = () => {
    ref.current.style.transform = "translate(0,0)";
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileTap={{ scale: 0.9 }}
      className="px-8 py-3 bg-yellow-500 text-black font-semibold rounded-xl shadow-xl transition"
    >
      {children}
    </motion.button>
  );
}