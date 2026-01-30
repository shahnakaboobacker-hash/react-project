import React, { useEffect } from 'react';
import './Carosal.css';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import AOS from 'aos';
import 'aos/dist/aos.css';

import image from '../Images/coro.png';
import image2 from '../Images/aa.jpg';
import image3 from '../Images/whitegrl1.png';

export default function Carosal() {

  useEffect(() => {
    AOS.init({
      duration: 1200,
      easing: 'ease-in-out',
      once: false,
    });

    const carousel = document.getElementById('demo');
    if (carousel) {
      carousel.addEventListener('slid.bs.carousel', () => {
        AOS.refreshHard();   // 🔥 re-trigger animations
      });
    }
  }, []);

  return (
    <div className="container-fluid mt-5">

      <div id="demo" className="carousel slide" data-bs-ride="carousel">

        {/* Indicators */}
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#demo" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#demo" data-bs-slide-to="2"></button>
        </div>

        {/* Slides */}
        <div className="carousel-inner">

          {/* Slide 1 */}
          <div className="carousel-item active">
            <div className="abcd">
              <img src={image} className="d-block img-fluid caroimage" alt="slide1" />
              <div className="bottom-right" data-aos="zoom-in-up">
                I L A R I A
              </div>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item">
            <div className="abcd">
              <img src={image2} className="d-block img-fluid caroimage" alt="slide2" />
              <div className="centered">
                <h1 data-aos="fade-up">Elegance in every stitch</h1>
                <p data-aos="fade-right" data-aos-delay="300">
                  Redefine your wardrobe with timeless trends.
                </p>
                <a
                  href="#"
                  data-aos="zoom-in"
                  data-aos-delay="600"
                  className="btn btn-light btn-lg mt-3 rounded-pill"
                >
                  Shop Now
                </a>
              </div>
            </div>
          </div>

          

          {/* Slide 3 */}
          <div className="carousel-item">
            <div className="abcd">
              <img src={image3} className="d-block img-fluid caroimage" alt="slide3" />
              <div className="centered">
                <h1 data-aos="fade-left">Where Fashion Meets Passion</h1>
                <p data-aos="fade-up" data-aos-delay="300">
                  Explore luxurious styles crafted for confidence.
                </p>
                <a
                  href="#"
                  data-aos="zoom-in"
                  data-aos-delay="600"
                  className="btn btn-light btn-lg mt-3 rounded-pill"
                >
                  Shop Now
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Controls */}
        <button className="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button className="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>
    </div>
  );
}
