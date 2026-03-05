import { Link } from "react-router-dom";
import { Fuel, Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-accent flex items-center justify-center">
                <Fuel className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
              </div>
              <span className="font-heading text-base sm:text-lg font-bold">
                PetrolPump<span className="text-primary">Services</span>
              </span>
            </div>
            <p className="text-secondary-foreground/60 text-sm leading-relaxed">
              Complete petrol pump solutions — from infrastructure to digital marketing. 
              Trusted by 200+ fuel station dealers across India.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 text-primary text-sm">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {["Home", "Services", "Standard Petro", "Booking", "Contact"].map((item) => (
                <Link
                  key={item}
                  to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`}
                  className="text-sm text-secondary-foreground/60 hover:text-primary transition-colors flex items-center gap-1 group"
                >
                  <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 text-primary text-sm">Our Services</h4>
            <div className="flex flex-col gap-2 text-sm text-secondary-foreground/60">
              <span>CCTV Installation</span>
              <span>Fuel Dispenser Repair</span>
              <span>Pump Maintenance</span>
              <span>Canopy Solutions</span>
              <span>Solar Energy</span>
              <span>Digital Marketing</span>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 text-primary text-sm">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-secondary-foreground/60">
              <a href="tel:+917389654447" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" /> +91 7389654447
              </a>
              <a href="mailto:info@petrolpumpservices.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" /> info@petrolpumpservices.com
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Indore, Madhya Pradesh, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 mt-10 md:mt-12 pt-6 md:pt-8 text-center text-xs sm:text-sm text-secondary-foreground/40">
          © {new Date().getFullYear()} PetrolPumpServices.com — All rights reserved. Powered by Standard Petro India Pvt. Ltd.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
