import React from 'react'
import './kidswear.css'
import image1 from '../Images/kids1.jpg'
import image2 from '../Images/kids2.jpg'
import image3 from '../Images/kids3.jpg'
import image4 from '../Images/kids4.jpg'
import image5 from '../Images/party1.jpg'
import image6 from '../Images/party2.jpg'

import image7 from '../Images/party3.jpg'
import image8 from '../Images/party4.jpg'

export default function Babywear() {
    
      const handleClick = () => {
    alert("Redirect to more products");
  };

  return (
    <div>
      <div class="container-fluid mt-5">
    <h2 class="mb-4 text-center">KIDS WEAR</h2>
    <h3 class="mb-4">Frocks</h3>
    <div class="row g-4">
        <div class="col-md-3">
            <div class="card text-center">
                <img src={image1}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div class="card-body">
                    <h5 class="card-title">Pink Frock</h5>
                    <p class="price">$25</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card text-center">
                <img src={image2}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div class="card-body">
                    <h5 class="card-title">Green Frock</h5>
                    <p class="price">$20</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card text-center">
                <img src={image3}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div class="card-body">
                    <h5 class="card-title">Brown Frock</h5>
                    <p class="price">$30</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card text-center">
                <img src={image4}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div class="card-body">
                    <h5 class="card-title">Royal Frock</h5>
                    <p class="price">$22</p>
                </div>
            </div>
        </div>
    </div>
</div>

<div class="container-fluid mt-5">
    <h3 class="mb-4">Party wear</h3>
    <div class="row g-4">
        <div class="col-md-3">
            <div class="card text-center">
                <img src={image5}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div class="card-body">
                    <h5 class="card-title">Denim Set</h5>
                    <p class="price">$50</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card text-center">
                <img src={image6}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div class="card-body">
                    <h5 class="card-title">Black Set</h5>
                    <p class="price">$35</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card text-center">
                <img src={image7}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div class="card-body">
                    <h5 class="card-title">Peach Set</h5>
                    <p class="price">$60</p>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card text-center">
                <img src={image8}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div class="card-body">
                    <h5 class="card-title">Rose Set</h5>
                    <p class="price">$120</p>
                </div>
            </div>
        </div>
    </div>

<div class="text-center mt-4">
<center>  <button
          className="btn btn-lg text-white check-more-btn butt"
          onClick={handleClick}
        >
          Check More
        </button></center> 
            </div>
 </div>
 
    </div>
  )
}
