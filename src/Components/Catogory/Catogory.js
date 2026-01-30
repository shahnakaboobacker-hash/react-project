import React from "react";
import "./Catogory.css";

import image1 from '../Images/bridal.jpg'
import image2 from  '../Images/crdst1.jpg'
import image3 from  '../Images/ethnic.jpg'
import image4 from  '../Images/pants.jpg'
import image5 from  '../Images/kids1.jpg'
import image6 from  '../Images/manshirt1.jpg'
import image7 from  '../Images/tunics.jpg'
import image8 from '../Images/crdst4.jpg'


export default function Catogory() {
  return (
    <div className="container my-5">
      <h3 className="fw-bold mb-4">Browse by category</h3>

      <div className="row g-3">

        <div className="col-md-3 col-6">
          <div
            className="category-box"
           style={{ backgroundImage: `url(${image1})` }}
          >
            <div className="category-overlay"></div>
            <div className="category-text">Bridal Gowns</div>
          </div>
        </div>

        <div className="col-md-3 col-6">
          <div
            className="category-box"
            style={{ backgroundImage: `url(${image2})` }}

          >
            <div className="category-overlay"></div>
            <div className="category-text">Co-ord Sets</div>
          </div>
        </div>

        <div className="col-md-3 col-6">
          <div
            className="category-box"
            style={{ backgroundImage: `url(${image3})` }}

          >
            <div className="category-overlay"></div>
            <div className="category-text">Ethnics</div>
          </div>
        </div>

        <div className="col-md-3 col-6">
          <div
            className="category-box"
                        style={{ backgroundImage: `url(${image4})` }}

          >
            <div className="category-overlay"></div>
            <div className="category-text">Pants</div>
          </div>
        </div>

        <div className="col-md-3 col-6">
          <div
            className="category-box"
                        style={{ backgroundImage: `url(${image5})` }}

          >
            <div className="category-overlay"></div>
            <div className="category-text">Kids Wear</div>
          </div>
        </div>

        <div className="col-md-3 col-6">
          <div
            className="category-box"
                        style={{ backgroundImage: `url(${image6})` }}

          >
            <div className="category-overlay"></div>
            <div className="category-text">Men's Wear</div>
          </div>
        </div>

        <div className="col-md-3 col-6">
          <div
            className="category-box"
            style={{ backgroundImage: `url(${image7})` }}
          >
            <div className="category-overlay"></div>
            <div className="category-text">Tunics</div>
          </div>
        </div>

        <div className="col-md-3 col-6">
          <div
            className="category-box"
            style={{ backgroundImage: `url(${image8})` }}
          >
            <div className="category-overlay"></div>
            <div className="category-text">Scarfs</div>
          </div>
        </div> 

      </div>
    </div>
  );
}
