import { CheckCircle, ArrowRight } from "lucide-react";

export default function ServiceCard({
  icon,
  title,
  subtitle,
  items,
  color,
  buttonText,
}) {
  return (
    <div className={`service-card ${color}`} data-aos="fade-up">
      <div className="service-head">
        <div className="service-icon">{icon}</div>

        <div>
          <h3>{title}</h3>
          <p className="service-subtitle">{subtitle}</p>
        </div>
      </div>

      <div className="service-list">
        {items.map((item) => (
          <p key={item}>
            <CheckCircle size={18} />
            {item}
          </p>
        ))}
      </div>

      {/* <button className="service-btn">
        {buttonText}
        <ArrowRight size={17} />
      </button> */}
    </div>
  );
}