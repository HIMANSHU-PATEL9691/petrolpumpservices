import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Wrench, Camera, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-petrol-station.jpg";
import serviceCctv from "@/assets/service-cctv.jpg";
import serviceDispenser from "@/assets/service-dispenser.jpg";
import serviceMaintenance from "@/assets/service-maintenance.jpg";
import serviceDigital from "@/assets/service-digital-marketing.jpg";
import serviceCanopy from "@/assets/service-canopy.jpg";
import serviceSolar from "@/assets/service-solar.jpg";
import StatsCounter from "@/components/StatsCounter";
import ServiceCard from "@/components/ServiceCard";
import Testimonials from "@/components/Testimonials";

const services = [
  { title: "CCTV Installation", description: "24/7 surveillance systems designed for fuel stations.", image: serviceCctv },
  { title: "Fuel Dispenser Repair", description: "Expert repair for all major fuel dispenser brands.", image: serviceDispenser },
  { title: "Pump Maintenance", description: "Preventive & corrective maintenance services.", image: serviceMaintenance },
  { title: "Canopy Solutions", description: "Fabrication & installation for all major brands.", image: serviceCanopy },
  { title: "Solar Energy", description: "Save electricity with solar systems.", image: serviceSolar },
  { title: "Digital Marketing", description: "Grow your petrol pump business online.", image: serviceDigital },
];

const highlights = [
  { icon: Shield, label: "200+ Dealers Trust Us" },
  { icon: Wrench, label: "10+ Years Experience" },
  { icon: Camera, label: "Pan India Service" },
  { icon: BarChart3, label: "Complete Solutions" },
];

const whyChooseUs = [
  { title: "Fast Service", desc: "Response within 24 hours" },
  { title: "Certified Experts", desc: "Skilled professionals" },
  { title: "Affordable Pricing", desc: "Best market rates" },
  { title: "Pan India Support", desc: "Available everywhere" },
];

const processSteps = [
  "Request Service",
  "Free Consultation",
  "On-Site Visit",
  "Execution",
];

const Index = () => {
  return (
    <div className="min-h-screen">

      {/* HERO */}
      <section className="relative min-h-[100vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImage} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="relative container mx-auto px-4 py-24">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl">

            <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-semibold">
              🚀 India's Leading Petrol Pump Services
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6">
              Complete Petrol Pump Solutions
            </h1>

            <p className="text-white/70 mb-8">
              From maintenance to digital growth — we handle everything.
            </p>

            <div className="flex gap-4">
              <Link to="/booking">
                <Button size="lg">Book Now</Button>
              </Link>
              <Link to="/services">
                <Button variant="outline">View Services</Button>
              </Link>
            </div>
          </motion.div>

          {/* Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {highlights.map((h, i) => (
              <div key={i} className="bg-white/10 p-4 rounded-lg text-white text-sm">
                <h.icon className="text-primary mb-2" />
                {h.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <StatsCounter />

      {/* SERVICES */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">Our Services</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <ServiceCard key={i} {...s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">Why Choose Us</h2>

          <div className="grid md:grid-cols-4 gap-6">
            {whyChooseUs.map((item, i) => (
              <div key={i} className="p-6 bg-white rounded-xl shadow">
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">How It Works</h2>

          <div className="grid md:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <div key={i} className="border p-6 rounded-xl">
                <div className="text-primary text-xl font-bold">{i + 1}</div>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Pricing</h2>

          <div className="flex flex-wrap justify-center gap-6">
            <div className="p-6 border rounded-xl w-60">
              <h3>Basic</h3>
              <p className="text-xl font-bold text-primary">₹2,999+</p>
            </div>

            <div className="p-6 border rounded-xl w-60">
              <h3>Standard</h3>
              <p className="text-xl font-bold text-primary">₹9,999+</p>
            </div>

            <div className="p-6 border rounded-xl w-60">
              <h3>Premium</h3>
              <p className="text-xl font-bold text-primary">Custom</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* CTA */}
      <section className="py-20 bg-black text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          Grow Your Petrol Pump Business 🚀
        </h2>

        <p className="mb-6 text-white/70">
          Get expert consultation today
        </p>

        <Link to="/booking">
          <Button size="lg">Book Now</Button>
        </Link>
      </section>

      {/* FLOATING BUTTONS */}
      <a href="tel:+917389654447" className="fixed bottom-6 left-6 bg-primary text-white p-4 rounded-full shadow-lg">
        📞
      </a>

      <a href="https://wa.me/917389654447" target="_blank" className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg">
        💬
      </a>

    </div>
  );
};

export default Index;