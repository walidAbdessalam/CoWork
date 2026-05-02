import { motion } from 'framer-motion';

/**
 * Reveal component for smooth scroll-reveal animations.
 * @param {Object} props
 * @param {React.ReactNode} props.children - The elements to be animated.
 * @param {number} [props.delay=0] - Delay before the animation starts.
 * @param {number} [props.y=40] - Initial vertical displacement.
 */
const Reveal = ({ children, delay = 0, y = 40 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.215, 0.61, 0.355, 1], // Custom clean easeOut (cubic-bezier)
      }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
