import React, { useEffect } from "react";
import "./Sale.css";

import AOS from "aos";
import "aos/dist/aos.css";

export default function Sale() {

  useEffect(() => {
    AOS.init({
      duration: 3000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <div className="container mt-5">
      <div className="row text-center">

        {/* CARD 1 */}
        <div
          className="col-lg-4"
          data-aos="fade-up"
          data-aos-duration="3000"
        >
          <div className="card bg-dark text-white">
            <h1 className="sale-text dark-bg">
              Sale <br />is <br /> Live!!
            </h1>
          </div>
        </div>

        {/* CARD 2 */}
        <div
          className="col-lg-4"
          data-aos="fade-up"
          data-aos-duration="3000"
          data-aos-delay="200"
        >
          <div className="card bg-light text-dark">
            <h1 className="sale-text light-bg">
              UpTo <br />50% <br />Off**
            </h1>
          </div>
        </div>

        {/* CARD 3 */}
        <div
          className="col-lg-4"
          data-aos="fade-up"
          data-aos-duration="3000"
          data-aos-delay="400"
        >
          <div className="card bg-dark text-white">
            <h1 className="sale-text dark-bg">
              Grab <br />Your <br /> Favourite
            </h1>
          </div>
        </div>

      </div>
    </div>
  );
}
