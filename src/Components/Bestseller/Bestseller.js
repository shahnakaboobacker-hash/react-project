import React from 'react'
import './Bestseller.css';

import image1 from '../Images/pin3.jpg'
import image2 from '../Images/ChatGPT Image Aug 17, 2025, 04_00_50 PM.png'
import image3 from '../Images/girl orng - Copy.jpg'
import image4 from '../Images/top.jpg'


export default function Bestseller() {

    const handleClick = () => {
    alert("Redirect to more products");
  };

  return (
    <div>
      <div className="container mt-5">
    <h4 className="mb-5 text-center fw-bold">Best Sellers</h4>
    <div className="row g-4">
        <div className="col-lg-3 col-md-6">
            <div className="card product-card">
                <img src={image1} className="card-img-top img-fluid zoom" alt="Jacket"/>
                <div className="card-body text-center">
                    <h5>Leather Jacket</h5>
                    <p className="price">$620 </p>
                </div>
            </div>
        </div>
        <div className="col-lg-3 col-md-6">
            <div className="card product-card">
                <img src={image2} className="card-img-top img-fluid zoom" alt="Jacket"/>
                <div className="card-body text-center">
                    <h5>Denim Jacket</h5>
                    <p className="price">$890 </p>
                </div>
            </div>
        </div>
        <div className="col-lg-3 col-md-6">
            <div className="card product-card">
                <img src={image3} className="card-img-top img-fluid zoom" alt="Jacket"/>
                <div className="card-body text-center">
                    <h5>Long Gown</h5>
                    <p className="price">$475 </p>
                </div>
            </div>
        </div>
        <div className="col-lg-3 col-md-6">
            <div className="card product-card">
                <img src={image4} className="card-img-top img-fluid zoom" alt="Jacket"/>
                <div className="card-body text-center">
                    <h5>Black Jacket</h5>
                    <p className="price">$500 </p>
                </div>
            </div>
        </div>
    </div>
   <div className="mt-5 text-center">
        <button
          className="btn btn-lg text-white check-more-btn"
          onClick={handleClick}
        >
          Check More
        </button>
      </div>
</div>
    </div>
  )
}
