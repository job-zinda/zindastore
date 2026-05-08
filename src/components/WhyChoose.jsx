// WhyChoose.jsx

import {
  Shield,
  Zap,
  Star,
  Headphones,
} from "lucide-react";

export default function WhyChoose() {

  const features = [
    {
      icon: <Shield />,
      title: "Trusted Platform",
    },

    {
      icon: <Zap />,
      title: "Fast Services",
    },

    {
      icon: <Star />,
      title: "Premium Quality",
    },

    {
      icon: <Headphones />,
      title: "24/7 Support",
    },
  ];

  return (
    <section className="why">

      <h2>
        Why Choose Us
      </h2>

      <div className="why-grid" data-aos="fade-down">

        {
          features.map((item) => (
            <div className="why-card">

              {item.icon}

              <h3>{item.title}</h3>

            </div>
          ))
        }

      </div>

    </section>
  );
}