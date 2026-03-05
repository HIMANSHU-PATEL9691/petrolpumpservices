import { useEffect, useState, useRef } from "react";
import { MessageSquare, Users, FileText, CheckCircle } from "lucide-react";
import { motion, useInView } from "framer-motion";

const stats = [
  { icon: MessageSquare, value: 4627, label: "Inquiries", suffix: "+" },
  { icon: Users, value: 3789, label: "Discussed With", suffix: "+" },
  { icon: FileText, value: 2876, label: "Quotation Given", suffix: "+" },
  { icon: CheckCircle, value: 224, label: "Projects Completed", suffix: "" },
];

function AnimatedNumber({ target, inView }: { target: number; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span>{count.toLocaleString()}</span>;
}

const StatsCounter = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="bg-secondary py-12 md:py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />
      <div className="relative container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-secondary-foreground">
                <AnimatedNumber target={stat.value} inView={inView} />
                {stat.suffix}
              </div>
              <p className="text-xs sm:text-sm text-secondary-foreground/60 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
