import React from 'react'
import './Feature.css';
import image1 from '../Images/deli.jpg'
import image2 from '../Images/tick.jpg'
import image3 from '../Images/box.jpg'
import image4 from '../Images/glbl.jpg'


export default function Feature() {
  return (
    <div>
      <div className="container-fluid  mt-5">
        <div className="row">
            <div className="col-md-3 text-center">
                 <img src={image1} className="rounded-circle me-3 mb-3 Imge"  alt="Logo"/>
                <h3 className='headi' >Free Delivery</h3>
                <p  className='prg' >Fast ,easy and  reliable <br />delivery at no extra cost.<br /></p>

                </div>
                <div className="col-md-3 text-center">
                 <img src={image2} className="rounded-circle me-3 mb-3 Imge"  alt="Logo"/>

                    <h3 className='headi'>Quality Guarantee</h3>
                      <p  className='prg' >Premium quality products <br />crafted to last</p>

                </div>
                <div className="col-md-3 text-center">
                 <img src={image3} className="rounded-circle me-3 mb-3 Imge"  alt="Logo"/>

                    <h3 className='headi'>Special Packaging</h3>
                    <p   className='prg'  >Beautifully packed with care<br /> for a perfect unboxing.</p>

                </div>
                <div className="col-md-3 text-center">
                 <img src={image4} className="rounded-circle me-3 mb-3 Imge " alt="Logo"/>

                <h3 className='headi'>Free Global Returns</h3>
                <p  className='prg'  >Easy and free worldwide <br />returns for every order</p>

            </div>
        </div>
       </div>  

    </div>
  )
}
