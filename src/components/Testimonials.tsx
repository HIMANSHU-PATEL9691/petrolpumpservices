import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "BPCL Dealer, Mumbai",
    quote: "Standard Petro delivered our fuel station canopy on time with exceptional quality. Their attention to detail and professional approach made the entire process smooth.",
  },
  {
    name: "Priya Sharma",
    role: "HPCL Dealer, Delhi",
    quote: "Outstanding service! The team handled everything from planning to execution. Our HPCL station looks modern and professional. Highly recommend their PEB solutions.",
  },
  {
    name: "Amit Patel",
    role: "IOCL Dealer, Ahmedabad",
    quote: "Best decision we made was choosing Standard Petro. Their expertise in fuel station construction is unmatched. The canopy installation was perfect and completed ahead of schedule.",
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-16 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-12">
          <p className="text-primary font-semibold text-xs sm:text-sm uppercase tracking-wider mb-2 flex items-center justify-center gap-2">
            <span className="w-6 h-px bg-primary" />
            Testimonials
            <span className="w-6 h-px bg-primary" />
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto text-sm sm:text-base">
            Trusted by fuel station dealers across India
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.45 }}
              className="bg-card rounded-xl p-5 sm:p-6 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border hover:border-primary/20 relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10" />
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-card-foreground/80 text-sm leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-accent flex items-center justify-center text-primary-foreground font-bold text-sm">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="font-semibold text-sm text-card-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
