import React from 'react'
import './menswear.css'
import image1 from '../Images/manshirt1.jpg'
import image2 from '../Images/shirt2.jpg'
import image3 from '../Images/manshrt2.jpg'
import image4 from '../Images/shirt3.jpg'
import image5 from '../Images/pant1.jpg'
import image6 from '../Images/pant2.jpg'

import image7 from '../Images/pant3.jpg'
import image8 from '../Images/pant4.jpg'

export default function Menswear() {
      
    const handleClick = () => {
    alert("Redirect to more products");
  };

  return (
    <div>
      <div className="container-fluid mt-5">
    <h2 className="mb-4 text-center ">MENS WEAR</h2>
    <h3 className="mb-4">Shirts</h3>
    <div className="row g-4">
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image1}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Formal Cotton<br />Soft Shirt</h5>
                    <p className="price">$50</p>
                </div>
            </div>
        </div>
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image2}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Yellow & White<br />cheque shirt</h5>
                    <p className="price">$35</p>
                </div>
            </div>
        </div>
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image3}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Pink A-line <br />Linen Shirt</h5>
                    <p className="price">$60</p>
                </div>
            </div>
        </div>
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image4}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Green Shaded<br />Cotton Shirt</h5>
                    <p className="price">$120</p>
                </div>
            </div>
        </div>
    </div>

    <div className="container-fluid mt-5">
    <h3 className="mb-4">Tousers</h3>
    <div className="row g-4">
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image5}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Cargo khaki Pant</h5>
                    <p className="price">$50</p>
                </div>
            </div>
        </div>
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image6}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Brown korean Trouser</h5>
                    <p className="price">$35</p>
                </div>
            </div>
        </div>
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image7}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Olive Green Pant</h5>
                    <p className="price">$60</p>
                </div>
            </div>
        </div>
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image8}  className="card-img-top img-fluid zoom imggg" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Faded Cotton pant</h5>
                    <p className="price">$120</p>
                </div>
            </div>
        </div>
    </div>
    <div className="text-center mt-4">
<center>  <button
          className="btn btn-lg text-white check-more-btn butt"
          onClick={handleClick}
        >
          Check More
        </button></center>    </div>
</div>

    </div>
    </div>
  )
}
