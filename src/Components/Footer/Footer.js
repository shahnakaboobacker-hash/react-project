import React from 'react'
import './Footer.css'

export default function Footer() {
  return (
    <div>
      <div className="container-fluid mt-5 ">
    <div className="row">
        <div className="col-lg-3" style={{backgroundColor: 'beige', padding: '60px' }}>
            <h1 className="fw-bold head" >I L A R I A</h1>
            <p className='par'>
                Ilaria embraces the art of timeless beauty with designs crafted to elevate every moment.
                Blending refined elegance with modern charm, each creation reflects comfort, grace,
                and effortless style.
            </p>
        </div>

        <div className="col-lg-3" style={{backgroundColor: 'beige', padding: '60px' }}>
            <h4 style={{textDecoration: "underline"}}>CUSTOMER SUPPORT</h4>
            <p className='secpara'>
                Customer Services<br />
                Contact Us<br />
                Track order<br />
                Shipping Info<br />
                Return & Exchange<br />
                Affiliate Program<br />
                Sale Seasons<br />
                Review Section<br />
            </p>
        </div>

        <div className="col-lg-3" style={{backgroundColor: 'beige', padding: '60px' }}>
            <h4 style={{textDecoration: "underline"}}>QUICKLINKS</h4>
            <p  className='secpara'>
                FAQs<br />
                Size Chart<br />
                Find a Store<br />
                Site Map<br />
                Gift Card<br />
                Offer Prices<br />
                Trift Store<br />
            </p>
        </div>

        <div className="col-lg-3" style={{backgroundColor: 'beige', padding: '60px' }}>
            <h4 style={{textDecoration: "underline"}}>HELPS</h4>
            <p  className='secpara'>
                Terms & Conditions<br />
                Reporting<br />
                Documentation<br />
                Support Policy<br />
                Privacy<br />
                QR Code<br />
                Review Section<br />
            </p>
        </div>
    </div>

    <div className="row smlftr" >
        <div className="col-12 text-center">
            <p className='sty'>
 Designed with love • Crafted with elegance • © 2025 ILARIA. All Rights Reserved.
                            </p>
        </div>
    </div>
</div>




    </div>
  )
}
