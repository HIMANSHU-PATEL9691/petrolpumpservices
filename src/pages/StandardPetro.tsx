import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Building, Award, Users, Globe, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-petrol-station.jpg";
import serviceCanopy from "@/assets/service-canopy.jpg";
import serviceSolar from "@/assets/service-solar.jpg";
import StatsCounter from "@/components/StatsCounter";
import Testimonials from "@/components/Testimonials";

const specializations = [
  {
    icon: Building,
    title: "Architecture Planning",
    description: "We transform your ideas into reality. Our architects and experts plan industrial, commercial, and residential projects with precision and compliance.",
  },
  {
    icon: Award,
    title: "Pre-Engineering Buildings",
    description: "Complete PEB solutions including civil construction and customized planning to satisfy all your requirements — from fuel stations to industrial warehouses.",
  },
  {
    icon: Globe,
    title: "Fuel Station Canopies",
    description: "Complete fuel station solutions from civil construction to canopy fascia work with customized designs for IOCL, HPCL, BPCL, Nayara, JIO, and more.",
  },
  {
    icon: Users,
    title: "Civil Construction",
    description: "Civil construction services for commercial and residential purposes including petrol pumps, industrial buildings, and infrastructure projects across India.",
  },
];

const brands = ["IOCL", "HPCL", "BPCL", "Nayara", "JIO", "Shell", "ESSAR", "GO GAS"];

const team = [
  { name: "Mr. Rajesh Arkhel", role: "Chief Executive Officer", email: "ceospipl@standardpetro.in" },
  { name: "Mrs. Renuka Varma", role: "Marketing Director", email: "marketing@standardpetro.in" },
];

const StandardPetro = () => {
  const specRef = useRef(null);
  const specInView = useInView(specRef, { once: true, margin: "-80px" });

  return (
    <div className="min-h-screen pt-24 pb-0">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Standard Petro" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero opacity-85" />
        </div>
        <div className="relative container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">About Us</p>
            <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-secondary-foreground leading-tight mb-4">
              Standard Petro India <span className="text-gradient">Pvt. Ltd.</span>
            </h1>
            <p className="text-secondary-foreground/70 text-lg leading-relaxed mb-6">
              With a decade of invaluable experience, we stand as the preferred choice for petrol pump dealers across India.
              Partnering directly with manufacturers, we offer a comprehensive range of high-quality petrol pump products at competitive prices.
            </p>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-3xl font-heading font-bold text-primary">10+</p>
                <p className="text-xs text-secondary-foreground/60">Years Experience</p>
              </div>
              <div className="w-px h-12 bg-secondary-foreground/20" />
              <div className="text-center">
                <p className="text-3xl font-heading font-bold text-primary">200+</p>
                <p className="text-xs text-secondary-foreground/60">Clients Served</p>
              </div>
              <div className="w-px h-12 bg-secondary-foreground/20" />
              <div className="text-center">
                <p className="text-3xl font-heading font-bold text-primary">Pan India</p>
                <p className="text-xs text-secondary-foreground/60">Service Coverage</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <StatsCounter />

      {/* Specializations */}
      <section ref={specRef} className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">What We Do</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">Our Specialization</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              We provide complete Pre-Engineering Building solutions under one roof, from small-scale services to heavy industrial jobs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specializations.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                animate={specInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="bg-card p-8 rounded-xl shadow-card border border-border hover:shadow-card-hover transition-shadow"
              >
                <s.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-heading font-bold text-card-foreground mb-3">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Canopy Portfolio */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Portfolio</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-foreground">Our Canopy Solutions</h2>
            <p className="text-secondary-foreground/60 mt-3 max-w-2xl mx-auto">
              Expertly fabricated structures for India's leading petroleum brands, delivered with precision and compliance.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {brands.map((brand) => (
              <div key={brand} className="bg-navy-light rounded-lg p-6 text-center border border-secondary-foreground/10">
                <p className="text-lg font-heading font-bold text-primary">{brand}</p>
                <p className="text-xs text-secondary-foreground/50 mt-1">Canopy Solutions</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl overflow-hidden h-64">
              <img src={serviceCanopy} alt="Canopy project" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-xl overflow-hidden h-64">
              <img src={serviceSolar} alt="Solar project" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="mt-10 bg-navy-light rounded-xl p-8 border border-secondary-foreground/10">
            <h3 className="text-xl font-heading font-bold text-secondary-foreground mb-4">Technical Specifications</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
              {[
                { label: "Structure", value: "PEB" },
                { label: "Rate", value: "₹6,500 - ₹7,000/sqm" },
                { label: "GST", value: "18%" },
                { label: "Coverage", value: "Pan India" },
              ].map((spec) => (
                <div key={spec.label}>
                  <p className="text-secondary-foreground/50">{spec.label}</p>
                  <p className="font-semibold text-primary">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "Company approved designs",
                "High-quality paint finish",
                "Quick project completion",
                "Strong foundation design",
                "UV protected roofing",
                "Weatherproof materials",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm text-secondary-foreground/70">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Our Leadership</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">Our Expert Team</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            {team.map((member) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card rounded-xl p-8 shadow-card border border-border text-center w-72"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-accent flex items-center justify-center text-primary-foreground font-heading font-bold text-xl mx-auto mb-4">
                  {member.name.split(" ").filter((_, i) => i > 0).map(n => n[0]).join("")}
                </div>
                <h3 className="font-heading font-bold text-card-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{member.role}</p>
                <a href={`mailto:${member.email}`} className="text-xs text-primary hover:underline">{member.email}</a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* CTA */}
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-secondary-foreground mb-4">
            Partner with Standard Petro
          </h2>
          <p className="text-secondary-foreground/60 mb-8 max-w-md mx-auto">
            Get a free consultation for your fuel station project. We serve all major oil company brands.
          </p>
          <Link to="/contact">
            <Button size="lg" className="gap-2">
              Contact Us <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default StandardPetro;
