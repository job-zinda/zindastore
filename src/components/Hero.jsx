// export default function Hero() {

//   const handleExplore = () => {
//     window.open(
//       "https://play.google.com/store/apps/details?id=com.zinda.zinda_store_customer",
//       "_blank"
//     );
//   };

//   return (
//     <section id="home" className="hero">
//       <div data-aos="zoom-in">
//         <h1>Everything You Need.</h1>

//         <h2>One Trusted Platform.</h2>

//         <p>
//           Zinda Store is a smart digital marketplace
//           offering Products, Services, and Courses
//           designed to empower individuals,
//           entrepreneurs, students, and businesses.
//         </p>

//         <div className="hero-buttons">
//           <button onClick={handleExplore}>
//             Explore Now
//           </button>

//           <button className="outline">
//             Learn More
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }



// import heroImg from "/hero.png";

export default function Hero() {
    const handleExplore = () => {
    window.open(
      "https://play.google.com/store/apps/details?id=com.zinda.zinda_store_customer",
      "_blank"
    );
  };
  return (
    <section className="hero" id="home">
      <div className="hero-left" data-aos="fade-right">
        <span className="hero-badge">
          Modern Digital Marketplace
        </span>

        <h1>
          Everything You Need.
          <span> One Trusted Platform.</span>
        </h1>

        <p>
         Zinda Store is a smart digital marketplace
           offering Products, Services, and Courses
           designed to empower individuals,
           entrepreneurs, students, and businesses.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn" onClick={handleExplore}>
            Explore Now
          </button>
{/* 
          <button className="secondary-btn">
            Learn More
          </button> */}
        </div>
      </div>

      {/* <div className="hero-right" data-aos="fade-left">
        <img src={heroImg} alt="" />
      </div> */}
    </section>
  );
}