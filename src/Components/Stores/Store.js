import React from 'react'

import './Store.css'

import image1 from '../Images/shop1.jpg'
import image2 from '../Images/shop2.jpg'
import image3 from '../Images/shop3.jpg'
export default function Store() {
  return (
    <div>
      <div className="container mt-5 mb-5">
    <h1 className="text-center fw-bold mb-5"
        style={{color:" rgb(129, 90, 53)", fontStyle: "italic"}}>
        Our Stores
    </h1>

    <div className="row text-center">

        <div className="col-md-4 mb-5">
            <img src={image1} 
                 className="img-fluid rounded shadow pict"
                 />
            <h3 className="mt-3 fw-bold strhd" >
                Coimbatore 
            </h3>
            <p className='strp'>
                Near Gandhipuram Bus Stand, Coimbatore – 641012 <br /> 
                Bridal, casual and luxury collections available.
            </p>
        </div>

        <div className="col-md-4 mb-5">
           <img src={image2} 
                 className="img-fluid rounded shadow pict"
                 />
            <h3 className="mt-3 fw-bold strhd" >
                Chennai 
            </h3>
            <p className='strp'>
                T. Nagar, Chennai – 600017 <br />
                Spacious showroom with festive & designer outfits.
            </p>
        </div>

        <div className="col-md-4 mb-5">
             <img src={image3} 
                 className="img-fluid rounded shadow pict"
                 />
            <h3 className="mt-3 fw-bold strhd" >
                Bangalore 
            </h3>
            <p className='strp'>
                Indiranagar, Bangalore – 560038 <br />
                Trendy collections for modern everyday fashion.
            </p>
        </div>

    </div>
</div>


    </div>
  )
}
