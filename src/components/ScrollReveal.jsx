import { motion } from 'framer-motion';

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  blur = false,
  scale = false,
}) {
  const directions = {
    up: { y: 30, x: 0 },
    down: { y: -30, x: 0 },
    left: { y: 0, x: -24 },
    right: { y: 0, x: 24 },
    none: { y: 0, x: 0 },
  };

  const offset = directions[direction] || directions.up;

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...offset,
        ...(blur && { filter: 'blur(6px)' }),
        ...(scale && { scale: 0.95 }),
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        x: 0,
        ...(blur && { filter: 'blur(0px)' }),
        ...(scale && { scale: 1 }),
      }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
