// components/ScrollReveal.jsx
<<<<<<< HEAD
import React from 'react';
=======
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
import { motion } from 'framer-motion';

export const FadeInUp = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  >
    {children}
  </motion.div>
<<<<<<< HEAD
);

export const StaggerContainer = ({ children, className = "" }) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    variants={{
      hidden: {},
      show: {
        transition: {
          staggerChildren: 0.2,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 30 },
      show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    }}
  >
    {children}
  </motion.div>
=======
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
);