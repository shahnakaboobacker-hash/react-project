import React from 'react'
import './Testimonial.css';
import image1 from '../Images/testilogo3.jpg'
import image2 from '../Images/testlogo1.jpg'
import image3 from '../Images/testlogo2.jpg'
import image4 from '../Images/testimonial.jpg'


export default function Testimonial() {
  return (
    <div>
       <section className="testimonial text-center mt-3" style={{
        background: `url(${image4}) center center / cover no-repeat`,}}>

  <div className="container position-relative">

    <div className="heading mb-5">
      <h2 className="head">
        Testimonials
      </h2>
    </div>

    <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">
      <div className="carousel-inner">

        <div className="carousel-item active">
          <div className="testimonial4_slide">
            <img src={image1} alt='wed' className="rounded-circle img-fluid mb-3 im" />
            <p className="mx-auto prgrph">
            “The collection exceeded every expectation. The detailing, the fit, and the feel are simply stunning. I’ve never felt more confident and elegant in any outfit.”  </p>         
             <h4 className="fw-bold mt-3" style={{color:" #323131;"}}>Client 1</h4>
          </div>
        </div>

        <div className="carousel-item">
          <div className="testimonial4_slide">
            <img src={image2}  alt='erf' className="rounded-circle img-fluid mb-3 im" />
            <p className="mx-auto prgrph" >
             “Beautiful designs with a perfect blend of comfort and style. Every piece feels thoughtfully crafted and truly special to wear.”            </p>
            <h4 className="fw-bold mt-3" style={{color:" #323131;"}}>Client 2</h4>
          </div>
        </div>

        <div className="carousel-item">
          <div className="testimonial4_slide">
            <img src={image3}  alt='fddd' className="rounded-circle img-fluid mb-3 im" />
            <p className="mx-auto prgrph" >
            “Absolutely obsessed with their latest collection! Stylish, fresh, and so comfortable—these outfits instantly elevate my look.”            </p>
            <h4 className="fw-bold mt-3" style={{color:" #323131;"}}>Client 3</h4>
          </div>
        </div>

      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
      </button>
    </div>
  </div>
</section>
    </div>
  )
}
