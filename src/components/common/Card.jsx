import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  hover = true,
  className = '',
  onClick,
  ...props 
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' } : {}}
      transition={{ duration: 0.2 }}
      className={`
        bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;