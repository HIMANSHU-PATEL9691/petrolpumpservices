import { motion } from "framer-motion";
import ServiceCard from "@/components/ServiceCard";
import serviceCctv from "@/assets/service-cctv.jpg";
import serviceDispenser from "@/assets/service-dispenser.jpg";
import serviceMaintenance from "@/assets/service-maintenance.jpg";
import serviceDigital from "@/assets/service-digital-marketing.jpg";
import serviceCanopy from "@/assets/service-canopy.jpg";
import serviceSolar from "@/assets/service-solar.jpg";

const services = [
  {
    title: "CCTV Installation",
    description: "Complete surveillance solutions for petrol pumps including HD cameras, DVR/NVR systems, remote monitoring via mobile app, night vision, and weatherproof housing. We handle everything from site survey to installation and AMC support.",
    image: serviceCctv,
    price: "From ₹25,000",
  },
  {
    title: "Fuel Dispenser Repair",
    description: "Expert repair and calibration services for all major fuel dispenser brands including Gilbarco, Wayne, Tatsuno, and more. Nozzle replacement, meter calibration, electronic board repair, and emergency breakdown support.",
    image: serviceDispenser,
    price: "From ₹5,000",
  },
  {
    title: "Petrol Pump Maintenance",
    description: "Comprehensive preventive and corrective maintenance packages. Tank inspection, pipeline testing, fire safety equipment servicing, electrical system maintenance, and regulatory compliance support for PESO and CCOE.",
    image: serviceMaintenance,
    price: "Custom Quote",
  },
  {
    title: "Fuel Station Canopy",
    description: "Pre-engineered building canopy solutions for all major brands — IOCL, HPCL, BPCL, Nayara, JIO, Shell. Complete civil construction, fabrication, fascia work, LED signage, and brand-compliant designs. Rates from ₹6,500/sqm.",
    image: serviceCanopy,
    price: "₹6,500/sqm",
  },
  {
    title: "Solar Energy Solutions",
    description: "Rooftop solar power systems for fuel stations. On-grid and off-grid installations, net metering support, government subsidy assistance, and complete project management from design to commissioning.",
    image: serviceSolar,
    price: "From ₹3.5L",
  },
  {
    title: "Digital Marketing",
    description: "Complete digital presence for your petrol pump business. Google My Business optimization, social media management, SEO, paid advertising, website development, and reputation management to attract more customers.",
    image: serviceDigital,
    price: "From ₹10,000/mo",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <section className="bg-gradient-hero py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Our Services</p>
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-secondary-foreground mb-4">
              Complete Fuel Station Solutions
            </h1>
            <p className="text-secondary-foreground/60 max-w-2xl mx-auto">
              From CCTV installation to canopy construction — we provide every service your petrol pump needs under one roof.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <ServiceCard key={s.title} {...s} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
