import { motion } from 'framer-motion';

/**
 * SlideIn Component
 * Flexible slide animation from any direction
 */
const SlideIn = ({
  children,
  direction = 'left',
  delay = 0,
  duration = 0.5,
  distance = 100,
  className = '',
  once = true
}) => {
  // Define slide directions
  const directions = {
    left: { x: -distance, y: 0 },
    right: { x: distance, y: 0 },
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance }
  };

  const variants = {
    hidden: {
      opacity: 0,
      ...directions[direction]
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay,
        ease: [0.25, 0.4, 0.25, 1]
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.3 }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * SlideInFromSide Component
 * Specialized for sidebar/drawer animations
 */
export const SlideInFromSide = ({
  children,
  isOpen,
  side = 'right',
  className = ''
}) => {
  const variants = {
    left: {
      closed: { x: '-100%' },
      open: { x: 0 }
    },
    right: {
      closed: { x: '100%' },
      open: { x: 0 }
    },
    top: {
      closed: { y: '-100%' },
      open: { y: 0 }
    },
    bottom: {
      closed: { y: '100%' },
      open: { y: 0 }
    }
  };

  return (
    <motion.div
      initial="closed"
      animate={isOpen ? 'open' : 'closed'}
      variants={variants[side]}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 30
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * SlideFadeStack Component
 * Cards that slide and fade in sequence
 */
export const SlideFadeStack = ({
  children,
  direction = 'up',
  staggerDelay = 0.1,
  className = ''
}) => {
  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay
      }
    }
  };

  const directions = {
    up: { y: 60 },
    down: { y: -60 },
    left: { x: -60 },
    right: { x: 60 }
  };

  const item = {
    hidden: {
      opacity: 0,
      ...directions[direction]
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.4, 0.25, 1]
      }
    }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {Array.isArray(children) ? (
        children.map((child, index) => (
          <motion.div key={index} variants={item}>
            {child}
          </motion.div>
        ))
      ) : (
        <motion.div variants={item}>{children}</motion.div>
      )}
    </motion.div>
  );
};

/**
 * ExpandCollapse Component
 * For accordion-style animations
 */
export const ExpandCollapse = ({
  children,
  isOpen,
  className = ''
}) => {
  return (
    <motion.div
      initial={false}
      animate={{
        height: isOpen ? 'auto' : 0,
        opacity: isOpen ? 1 : 0
      }}
      transition={{
        height: {
          duration: 0.4,
          ease: [0.25, 0.4, 0.25, 1]
        },
        opacity: {
          duration: 0.25,
          ease: 'easeInOut'
        }
      }}
      style={{ overflow: 'hidden' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * RotateIn Component
 * Entrance with rotation
 */
export const RotateIn = ({
  children,
  delay = 0,
  duration = 0.6,
  className = ''
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        rotate: -10,
        scale: 0.9
      }}
      whileInView={{
        opacity: 1,
        rotate: 0,
        scale: 1
      }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.4, 0.25, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default SlideIn;