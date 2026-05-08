import { useState } from "react";
import { Menu, X } from "lucide-react";

import Logo from "/zinda store.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    setOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <nav className="navbar">
        {/* Logo */}
        <div className="logo">
          <img src={Logo} alt="Zinda Store Logo" />
        </div>

        {/* Desktop Menu */}
        <div className="nav-links">
          <button onClick={() => scrollToSection("home")}>
            Home
          </button>

          <button onClick={() => scrollToSection("about")}>
            About
          </button>

          <button onClick={() => scrollToSection("services")}>
            Services
          </button>

          <button onClick={() => scrollToSection("contact")}>
            Contact
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="mobile-btn"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="mobile-menu">
          <button onClick={() => scrollToSection("home")}>
            Home
          </button>

          <button onClick={() => scrollToSection("about")}>
            About
          </button>

          <button onClick={() => scrollToSection("services")}>
            Services
          </button>

          <button onClick={() => scrollToSection("contact")}>
            Contact
          </button>
        </div>
      )}
    </>
  );
}