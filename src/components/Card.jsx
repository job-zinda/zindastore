export default function Card({ icon, title, text }) {
  return (
    <div className="card" data-aos="fade-up">
      {icon}

      <h3>{title}</h3>

      <p>{text}</p>
    </div>
  );
}