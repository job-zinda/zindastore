import ServiceCard from "./ServiceCard";
import {
  Package,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

export default function Services() {
  return (
    <section id="services" className="services">
       <div className="section-title">
        Servies
      </div>
      <div className="service-grid">
        <ServiceCard
          icon={<Package />}
          title="Products"
          color="orange"
          subtitle="Quality products at the right price."
          items={[
            "Digital & physical products",
            "Business tools & accessories",
            "Educational resources",
            "Affordable solutions",
          ]}
          // buttonText="Browse Products"
        />

        <ServiceCard
          icon={<BriefcaseBusiness />}
          title="Services"
          color="purple"
          subtitle="Reliable services that help you move forward."
          items={[
            "Digital services",
            "Business & marketing support",
            "Technical & creative services",
            "Personal and professional solutions",
          ]}
          // buttonText="View Services"
        />

        <ServiceCard
          icon={<GraduationCap />}
          title="Courses"
          color="green"
          subtitle="Learn today. Grow for life."
          items={[
            "Skill development programs",
            "Career-oriented courses",
            "Business & digital learning",
            "Beginner to advanced levels",
          ]}
          // buttonText="Explore Courses"
        />
      </div>
    </section>
  );
}