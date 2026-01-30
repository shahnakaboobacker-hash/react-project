import React from 'react'
import './Bestoffer.css';

import image1 from '../Images/maxi1.jpg'
import image2 from '../Images/skirt2.jpg'
import image3 from '../Images/maxi3.jpg'
import image4 from '../Images/winter3.jpg'

export default function Bestoffer() {
    const handleClick = () => {
    alert("Redirect to more products");
  };

  return (
    <div>
      <div class="container mt-5 text-center">
    <h4 class="mb-5 text-center fw-bold">Best Offers </h4>
    <div class="row g-4">
        <div class="col-lg-3 col-md-6">
            <div class="card product-card  ">
                <img src={image1} class="card-img-top img-fluid zoom" alt="Offer"/>
                <div class="card-body text-center">
                    <h5>Red Dress</h5>
                    <p class="price">$85 <span class="offer-price">$130</span></p>
                </div>
            </div>
        </div>
        <div class="col-lg-3 col-md-6">
            <div class="card product-card">
                <img src={image2} class="card-img-top img-fluid zoom" alt="Offer"/>
                <div class="card-body text-center">
                    <h5>Blue Dress</h5>
                    <p class="price">$95 <span class="offer-price">$140</span></p>
                </div>
            </div>
        </div>
        <div class="col-lg-3 col-md-6">
            <div class="card product-card">
                <img src={image3} class="card-img-top img-fluid zoom" alt="Offer"/>
                <div class="card-body text-center">
                    <h5>Green Dress</h5>
                    <p class="price">$80 <span class="offer-price">$125</span></p>
                </div>
            </div>
        </div>
        <div class="col-lg-3 col-md-6">
            <div class="card product-card">
                <img src={image4} class="card-img-top img-fluid zoom" alt="Offer"/>
                <div class="card-body text-center">
                    <h5>Yellow Dress</h5>
                    <p class="price">$90 <span class="offer-price">$140</span></p>
                </div>
            </div>
        </div>
    </div>
    <div class="mt-5">
    <button
          className="btn btn-lg text-white check-more-btn"
          onClick={handleClick}>
          Check More
        </button>   
         </div>
</div>

    </div>
  )
}
