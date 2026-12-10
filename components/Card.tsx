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
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        delay: index * 0.08,
        duration: 0.95,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={isNotHover ? undefined : { y: -10, scale: 1.02 }}
      className="group relative overflow-hidden rounded-[1.6rem] border border-primary/10 bg-primary/[0.055] p-5 shadow-soft"
    >
      <div className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-secondary/[0.14] blur-2xl transition group-hover:bg-secondary/[0.14]" />
      {children}
    </motion.div>
  );
};

export default Card;
