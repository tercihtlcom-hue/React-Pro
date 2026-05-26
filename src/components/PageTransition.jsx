import { motion } from 'framer-motion'

const glitchVariants = {
  initial: {
    clipPath: 'inset(0 0 100% 0)',
    filter: 'hue-rotate(90deg) brightness(3)',
  },
  animate: {
    clipPath: 'inset(0 0 0% 0)',
    filter: 'hue-rotate(0deg) brightness(1)',
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.05,
    }
  },
  exit: {
    clipPath: 'inset(100% 0 0 0)',
    filter: 'hue-rotate(-90deg) brightness(3)',
    transition: { duration: 0.5 }
  }
}

function PageTransition({ children }) {
  return (
    <motion.div
      variants={glitchVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ position: 'relative' }}
    >
      {/* Glitch scanlines overlay */}
      <motion.div
        className="transition-scanlines"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      />
      {children}
    </motion.div>
  )
}

export default PageTransition