import React from "react";
import "./Review.css";
import image1 from "../Images/testptshp.png";
import image2 from "../Images/kids6.jpg";
import image3 from "../Images/bridal.jpg";
import image4 from "../Images/pinman4.jpg";

export default function Review() {
  return (
    <>
      {/* HERO SECTION */}
      <div className="container-fluid mt-5 position-relative p-0">
        <img
          src={image1}
          alt="Fashion Banner"
          className="img-fluid w-100"
          style={{ height: "600px", objectFit: "cover" }}
        />

        <div className="position-absolute top-50 start-50 translate-middle text-center">
          <h1 style={{ color: "#ede7e1", fontSize: "3.5rem" }}>
            Where Fashion Meets Passion
          </h1>
          <p style={{ color: "#ede7e1", fontSize: "1.5rem" }}>
            Explore luxurious styles crafted for your confidence and comfort.
          </p>

          <a
            href="#"
            className="btn btn-light btn-lg mt-3 rounded-pill shadow-sm px-4 py-2"
            style={{ color: "rgb(129,90,53)" }}
          >
            Shop Now
          </a>
        </div>
      </div>

      {/* CUSTOMER REVIEW SECTION */}
      <div className="container-fluid mt-5">
        <h3 className="ms-3">Customer Review Summary</h3>

        <div className="row p-4">
          {/* CARD 1 */}
          <div className="col-md-4 mb-4">
            <div className="card shadow h-100">
<img
  src={image2}
  className="card-img-top"
  alt="Jacket"
  style={{ height: "280px", objectFit: "cover" }}
/>              <div className="card-body">
                <p>
                  Blue Denim Frock <br />$342 <br />
                  Rating: (4/5)
                </p>
                <p style={{ color: "gold", fontSize: "1.5rem" }}>★★★★☆</p>

                <h6>1. Shahna Shahil</h6>
                <p>Wowww.. An amazing dress .. just loved it</p>

                <h6>2. Dominic</h6>
                <p>Too good frock .. nice material</p>

                <h6>3. Taresa</h6>
                <p>My girl is slaying in that dress</p>

                <button className="btn btn-light mt-3">Check more</button>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-md-4 mb-4">
            <div className="card shadow h-100">
<img
  src={image3}
  className="card-img-top"
  alt="Jacket"
  style={{ height: "280px", objectFit: "cover" }}
/>              <div className="card-body">
                <p>
                  White Full-length Bridal Gown <br />$653 <br />
                  Rating: (5/5)
                </p>
                <p style={{ color: "gold", fontSize: "1.5rem" }}>★★★★★</p>

                <h6>1. Ezlin</h6>
                <p>Very gorgeous dress</p>

                <h6>2. Patrick</h6>
                <p>Top quality product</p>

                <h6>3. Angel</h6>
                <p>Whenever I wear it, I feel like an angel</p>

                <button className="btn btn-light mt-3">Check more</button>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-md-4 mb-4">
            <div className="card shadow h-100">
<img
  src={image4}
  className="card-img-top"
  alt="Jacket"
  style={{ height: "280px", objectFit: "cover" }}
/>
              <div className="card-body">
                <p>
                  Brown Knee-length Jacket <br />$746 <br />
                  Rating: (4.5/5)
                </p>
                <p style={{ color: "gold", fontSize: "1.5rem" }}>★★★★☆</p>

                <h6>1. Samuel</h6>
                <p>Very comfortable in winter</p>

                <h6>2. Cinderella</h6>
                <p>Nice fitting and color</p>

                <h6>3. Ezikiel</h6>
                <p>Anyone can easily wear it</p>

                <button className="btn btn-light mt-3">Check more</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
