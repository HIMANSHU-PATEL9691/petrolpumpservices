import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  index: number;
  price?: string;
}

const ServiceCard = ({ title, description, image, index, price }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.08, duration: 0.45 }}
      className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-border hover:border-primary/20 hover:-translate-y-1"
    >
      <div className="relative h-44 sm:h-52 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {price && (
          <div className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-md">
            {price}
          </div>
        )}
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="font-heading font-bold text-base sm:text-lg text-card-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">{description}</p>
        <Link to="/booking">
          <Button size="sm" className="gap-2 group/btn">
            Book Now <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
