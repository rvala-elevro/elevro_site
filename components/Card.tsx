"use client";
import { fadeUp } from "@/lib/animation-variants";
import { motion } from "motion/react";
import React from "react";
const Card = ({
  children,
  index,
  isNotHover = false,
}: {
  children: React.ReactNode;
  index: number;
  isNotHover?: boolean;
}) => {
  return (
    <motion.div
      key={index}
      variants={fadeUp}
      initial={false}
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        delay: index * 0.08,
        duration: 0.95,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={isNotHover ? undefined : { y: -3 }}
      className="clean-card group relative flex min-w-0 flex-col rounded-2xl border border-primary/10 bg-white p-5 sm:p-6"
    >
      {children}
    </motion.div>
  );
};

export default Card;
