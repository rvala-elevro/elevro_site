"use client";
import { fadeUp, staggerParent } from "@/lib/animation-variants";
import {
  CloudCog,
  Layers3,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { motion } from "motion/react";
import DescriptionIndex from "./DescriptionIndex";
interface Cards {
  title: string;
  text: string;
}
const PageCard = ({ cards, page }: { cards: Cards[]; page: string }) => {
  const aboutIcons = [ShieldCheck, CloudCog, Layers3];
  const contactIcons = [Mail, MapPin, Phone];
  const icons = page === "about" ? aboutIcons : contactIcons;
  return (
    <motion.div
      variants={staggerParent}
      initial={false}
      whileInView="visible"
      viewport={{ once: true }}
      className="grid gap-5"
    >
      {cards.map((item, index) => {
        const Icon = icons[index];

        return (
          <motion.div
            key={item.title}
            variants={fadeUp}
            className="clean-card rounded-2xl border border-primary/10 bg-white p-5"
          >
            <Icon className="h-7 w-7 text-secondary" />
            <h3 className="mt-3 text-xl font-semibold text-primary">
              {item.title}
            </h3>

          </motion.div>
        );
      })}
      <DescriptionIndex items={cards} label="More about our team" />
    </motion.div>
  );
};

export default PageCard;
