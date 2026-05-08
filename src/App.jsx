// import { useEffect } from "react";
// import AOS from "aos";
// import './components/Style.css'
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import About from "./components/About";
// import Services from "./components/Services";
// import Contact from "./components/Contact";
// import Footer from "./components/Footer";

// export default function App() {
//   useEffect(() => {
//     AOS.init({
//       duration: 1000,
//       once: false,
//     });
//   }, []);

//   return (
//     <>
//       <Navbar />
//       <Hero />
//       <About />
//       <Services />
//       <Contact />
//       <Footer />
//     </>
//   );
// }


import { useEffect } from "react";
import AOS from "aos";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChoose from "./components/WhyChoose";
import WhatsAppButton from "./components/WhatsAppButton";

import Stats from "./components/Stats";
// import Testimonials from "./components/Testimonials";
// import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import './Styles/about.css'
import './Styles/card.css'
import './Styles/contact.css'
import './Styles/footer.css'
import './Styles/global.css'
import './Styles/hero.css'
import './Styles/navbar.css'
import './Styles/services.css'
import './Styles/why.css'
import './Styles/stats.css'
import './Styles/whatsapp.css'




export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChoose />
      <Stats />
      {/* <Testimonials />
      <CTA /> */}
      <Contact />
            <WhatsAppButton />

      <Footer />
    </>
  );
}