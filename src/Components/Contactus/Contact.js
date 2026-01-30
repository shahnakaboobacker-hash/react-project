import React from 'react'
import image1 from '../Images/bg1.png';
import './Contact.css'

export default function Contact() {
  return (
    <div>

       <div className="container-fluid px-0">
      <img src={image1} alt="chicago" className="d-block img-fluid imge" />
      <div className="centered"><h1 className='hdg'>Elegance in every stitch</h1>
       <p className='prr'>Redefine your wardrobe with timeless trends and collections.</p>
       <center> <a href="#" className="btn btn-light btn-lg mt-3 rounded-pill shadow-sm px-4 py-2 btt" >Contact us</a></center>
            </div>  </div>

      <div className="container my-5 p-5 rounded-4 shadow"  style={{ backgroundColor: "beige" }}>
    <h2 className="text-center mb-4" style={{ color: "rgb(129,90,53)", fontStyle: "italic" }}>Contact Us</h2>
    <form>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label for="name" className="form-label fw-bold">Full Name</label>
          <input type="text" className="form-control" id="name" placeholder="Enter your full name" required/>
        </div>
        <div className="col-md-6 mb-3">
          <label for="email" className="form-label fw-bold">Email Address</label>
          <input type="email" className="form-control" id="email" placeholder="Enter your email" required/>
        </div>
      </div>

      <div className="mb-3">
        <label for="subject" className="form-label fw-bold">Subject</label>
        <input type="text" className="form-control" id="subject" placeholder="Enter subject"/>
      </div>

      <div className="mb-3">
        <label for="message" className="form-label fw-bold">Message</label>
        <textarea className="form-control" id="message" rows="5" placeholder="Write your message here..." required></textarea>
      </div>

      <div className="text-center">
        <button type="submit" className="btn btn-lg text-white" style={{ backgroundColor: "rgb(129,90,53)" }}>Send Message</button>
      </div>
    </form>
  </div>
    </div>



  )
}
