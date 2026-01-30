import React, { useEffect } from 'react';
import './Launching.css';

import AOS from 'aos';
import 'aos/dist/aos.css';

import image from '../Images/pinhang.jpg';

export default function Launching() {

  useEffect(() => {
    AOS.init({
      duration: 1200,
      easing: 'ease-in-out',
      once: true,
    });
  }, []);

  return (
    <div className="container-fluid mt-5" style={{ backgroundColor: "bisque" }}>
      <div className="row align-items-center">

        {/* TEXT SECTION */}
        <div className="col-lg-6 text-center" data-aos="fade-right">
          <h1 className="HEAD">
            We Are Proudly <br />Launching Our <br />Newly Designs...
          </h1>

          <p className="paragr">
            Discover a collection where luxury meets effortless elegance. Each design is crafted with refined 
            details, gentle tones, and modern silhouettes that celebrate your natural style. 
            Our newest launch brings together timeless sophistication and contemporary charm—created to elevate 
            your presence with a look that feels as beautiful as it appears.
          </p>
        </div>

        {/* IMAGE SECTION */}
        <div className="col-lg-6" data-aos="zoom-in">
          <img src={image} className="img-fluid" alt="Launch" />
        </div>

      </div>
    </div>
  );
}
