
// About.jsx

import Card from "./Card";

import {
  ShieldCheck,
  Heart,
  TrendingUp,
  ShoppingBag,
} from "lucide-react";

export default function About() {

  return (
    <section className="about" id="about">

      <div className="section-title">
        About Us
      </div>

      <h2>
        Built on Trust,
        <span> Quality & Opportunity</span>
      </h2>

      <p className="about-text">
       We focus on quality, affordability, and growth opportunities for everyone — because we believe every person deserves access to the best tools and knowledge.

      </p>

      <div className="about-grid">

        <Card
          icon={<ShieldCheck />}
          title="Quality First"
          text="Every product, service, and course is carefully curated for maximum value."
        />

        <Card
          icon={<Heart />}
          title="Affordability"
          text="Premium experiences at prices that make growth accessible to everyone."
        />

        <Card
          icon={<TrendingUp />}
          title="Growth"
          text="We build tools and knowledge that help you level up — personally and professionally."
        />

        <Card
          icon={<ShoppingBag />}
          title="For Everyone"
          text="From solo students to growing businesses, Zinda Store serves all."
        />

      </div>

    </section>
  );
}