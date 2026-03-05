import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Fuel, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Standard Petro", path: "/standard-petro" },
  { label: "Booking", path: "/booking" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navRef = useRef<any>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Close mobile menu on outside click
  useEffect(() => {
    const handleClick = (e: any) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen]);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
      backdrop-blur-xl border-b border-white/10
      ${scrolled ? "bg-white/80 shadow-lg" : "bg-white/50"}`}
    >
      <div className="container mx-auto flex items-center justify-between h-14 sm:h-16 px-4">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-red-600 flex items-center justify-center">
            <Fuel className="w-5 h-5 text-white" />
          </div>

          <span className="font-bold text-lg text-gray-900">
            PetrolPump<span className="text-red-600">Services</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">

          {navLinks.map((link) => {
            const active = location.pathname === link.path;

            // Services Mega Menu
            if (link.label === "Services") {
              return (
                <div key={link.path} className="relative group">

                  <Link
                    to={link.path}
                    className="relative text-sm font-medium text-gray-800 hover:text-red-600"
                  >
                    {link.label}

                    {active && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute left-0 -bottom-1 h-[2px] w-full bg-red-600"
                      />
                    )}
                  </Link>

                  {/* Mega Menu */}
                  <div className="absolute left-0 top-full mt-4 w-[500px] bg-white shadow-xl rounded-xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">

                    <div className="grid grid-cols-2 gap-6 text-sm">

                      <div>
                        <h4 className="font-semibold mb-3">Fuel Services</h4>
                        <ul className="space-y-2 text-gray-600">
                          <li>Petrol Filling</li>
                          <li>Diesel Filling</li>
                          <li>Engine Oil</li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Vehicle Care</h4>
                        <ul className="space-y-2 text-gray-600">
                          <li>Air Check</li>
                          <li>Battery Check</li>
                          <li>Car Wash</li>
                        </ul>
                      </div>

                    </div>

                  </div>

                </div>
              );
            }

            return (
              <Link
                key={link.path}
                to={link.path}
                className="relative text-sm font-medium text-gray-800 hover:text-red-600"
              >
                {link.label}

                {active && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute left-0 -bottom-1 h-[2px] w-full bg-red-600"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Phone + Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:+917389654447"
            className="flex items-center gap-2 text-sm text-gray-700 hover:text-red-600"
          >
            <Phone className="w-4 h-4" />
            <span>+91 7389654447</span>
          </a>

          <Link to="/booking">
            <Button size="sm">Book Service</Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-800"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="flex flex-col p-4 gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-gray-800 text-sm font-medium"
                >
                  {link.label}
                </Link>
              ))}

              <Link to="/booking">
                <Button className="w-full">Book Service</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;