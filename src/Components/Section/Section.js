import React from 'react'
import './Section.css';

import image1 from '../Images/bridal1.jpg'
import image2 from '../Images/bridal2.jpg'
import image3 from '../Images/crdst6.jpg'
import image4 from '../Images/crdst4.jpg'
import image5 from '../Images/winter1.jpg'
import image6 from '../Images/winter2.jpg'

export default function Section() {
  return (
    <div>
      <div className="hijab-section-bg">
    <div className="container my-5">

    <div className="row align-items-center mb-5">
        <div className="col-md-6">
            <img src={image1}  className="img-fluid rounded " style={{maxHeight:"350px",objectFit:"cover"}}  alt=""/>
          <img src={image2} className="img-fluid rounded " style={{maxHeight:"350px",objectFit:"cover"}} alt=""/>

        </div>
        <div className="col-md-6">
            <h2>Bridals </h2>
            <p style={{fontStyle: "italic", fontSize: "1.2rem ", lineHeight: '1.5'}}>
                Where elegance meets timeless beauty, our bridal designs are crafted to make every moment unforgettable.
                  Delicate detailing and luxurious fabrics bring your dream look to life.
                   Step into your special day with grace, confidence, and unmatched radiance.
            </p>
        </div>
    </div>

    <div className="row align-items-center mb-5">
        <div className="col-md-6 order-md-2">

            <img src={image3} className="img-fluid rounded " style={{maxHeight:"350px",objectFit:"cover"}} alt=""/>
        <img src={image4}  className="img-fluid rounded " style={{maxHeight:"350px",objectFit:"cover"}} alt=""/>

        </div>
        <div className="col-md-6 order-md-1">
            <h2>Co-ord Sets</h2>
            <p style={{fontStyle: "italic", fontSize: "1.2rem ", lineHeight: '1.5'}}>
                Effortless style begins with our perfectly paired co-ord sets, designed for modern trend lovers.
              Chic silhouettes and vibrant tones create a look that is bold yet beautifully balanced.
                Dress smart, feel confident, and stand out with coordinated perfection.
            </p>
        </div>
    </div>

    <div className="row align-items-center mb-5">
        <div className="col-md-6">
            <img src={image5}  className="img-fluid rounded " style={{maxHeight:"350px",objectFit:"cover"}} alt=""/>
            <img src={image6}  className="img-fluid rounded " style={{maxHeight:"350px",objectFit:"cover"}} alt=""/>

        </div>
        <div className="col-md-6">
            <h2>Winter Wears</h2>
            <p style={{fontStyle: "italic", fontSize: "1.2rem ", lineHeight: '1.5'}}>
                Embrace the season with warm, stylish layers crafted to keep you cozy and fashionable.
              Soft textures, rich colors, and premium comfort define our winter essentials.
               Stay snug, stay stylish, and step into winter with elegance
            </p>
        </div>
    </div>
    </div>
</div>
    </div>
  )
}
