
// Contact.jsx

import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

export default function Contact() {

  return (
    <section
      className="contact"
      id="contact"
    >

      {/* LEFT SIDE */}

      <div
        className="contact-left"
        data-aos="fade-right"
      >

        <span className="contact-tag">
          CONTACT US
        </span>

        <h2>
          We’re Always Here
          for You
        </h2>

        <p>
          Whether you’re just starting your
          freelancing journey, need help
          navigating the platform, or have
          a partnership proposal — we’re
          here to support you at every step.
        </p>

      </div>

      {/* RIGHT SIDE */}

      <div
        className="contact-info"
        data-aos="fade-left"
      >

        <div className="info-card">

          <div className="info-icon">
            <Phone />
          </div>

          <div>
            <h3>Phone Number</h3>

            <a href="tel:+91 9847561998">
              +91 98475 61998
            </a>
          </div>

        </div>

        <div className="info-card">

          <div className="info-icon">
            <Mail />
          </div>

          <div>
            <h3>Email Address</h3>

            <a href="mailto:zindasupport@gmail.com">
              zindasupport@gmail.com
            </a>
          </div>

        </div>

        <div className="info-card">

          <div className="info-icon">
            <MapPin />
          </div>

          <div>
            <h3>Location</h3>

            <p>
             Mannarkkad, Kerala, India
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

