import React from 'react'
import './Ladieswear.css';
import image1 from '../Images/bg1.png'
import image2 from '../Images/download (10) - Copy.jpg'
import image3 from '../Images/download (8) - Copy.jpg'
import image4 from '../Images/download (12) - Copy.jpg'
import image5 from '../Images/ethnic.jpg'
import image6 from '../Images/crdst1.jpg'

import image7 from '../Images/crdst5.jpg'
import image8 from '../Images/crdst2.jpg'
import image9 from '../Images/crdst4.jpg'
// import image10 from '../Images/bg1.png'

export default function Ladieswear() {

    
    const handleClick = () => {
    alert("Redirect to more products");
  };
  return (
    <div>

 <div className="container-fluid px-0">
          <img src={image1} alt="chicago" className="d-block img-fluid " style={{width:"100%", height:"700px"}}/>
           <div className="centered"><h1 className='imghd'>Elegance in every stitch</h1>
            <p className='imgpr'>Redefine your wardrobe with timeless trends and collections.</p>
             <center> <a href="#" className="btn btn-light btn-lg mt-3 rounded-pill shadow-sm px-4 py-2 " style={{color:" rgb(129, 90, 53)", fontSize:" 25px;"}}>Shop Now</a></center>
           </div>  
     </div>


      <div className="container-fluid mt-5">
    <h2 className="mb-4  text-center">LADIES WEAR</h2>
    <h3 className="mb-4">Ethnic wear</h3>
    <div className="row g-4">
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image3}  className="card-img-top img-fluid zoom ima" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Floral Beige kurti</h5>
                    <p className="price">$120</p>
                </div>
            </div>
        </div>
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image2} className="card-img-top img-fluid zoom ima" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Yellow kurta </h5>
                    <p className="price">$90</p>
                </div>
            </div>
        </div>
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image4} className="card-img-top img-fluid zoom ima" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Red Kurti</h5>
                    <p className="price">$150</p>
                </div>
            </div>
        </div>
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image5} className="card-img-top img-fluid zoom ima" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Yellow Anarkali</h5>
                    <p className="price">$130</p>
                </div>
            </div>
        </div>
    </div>
</div>

<div className="container-fluid mt-5">
    <h3 className="mb-4">Co-ord Sets</h3>
    <div className="row g-4">
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image6} className="card-img-top img-fluid zoom ima" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Blue lined<br />Co-ord set </h5>
                    <p className="price">$50</p>
                </div>
            </div>
        </div>
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image7}className="card-img-top img-fluid zoom ima" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Multi Colored <br />Co-ord Set</h5>
                    <p className="price">$35</p>
                </div>
            </div>
        </div>
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image8} className="card-img-top img-fluid zoom ima" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Denim Flayered<br />Co-ord Set</h5>
                    <p className="price">$60</p>
                </div>
            </div>
        </div>
        <div className="col-md-3">
            <div className="card text-center">
                <img src={image9} className="card-img-top img-fluid zoom ima" alt="Ethnic Dress 1" />
                <div className="card-body">
                    <h5 className="card-title">Off-White <br />Co-ord Set </h5>
                    <p className="price">$120</p>
                </div>
            </div>
        </div>
    </div>

   <div className="text-center mt-4">
     <center>  <button
          className="btn btn-lg text-white check-more-btn buttn"
          onClick={handleClick}
        >
          Check More
        </button></center>
    </div>
 </div>

    </div>
  )
}
