import React from 'react'
import image1 from '../Images/pic.jpg';

export default function Register() {
  return (
    <div>

      {/* IMAGE SECTION */}
      <div className="container-fluid mt-5">
        <div className="row">
          <img src={image1} alt="banner" className="img-fluid" />
        </div>
      </div>

      {/* REGISTER FORM */}
      <div className="container my-5 p-5 rounded-4 shadow" style={{ backgroundColor: "beige" }}>
        <h2 className="text-center mb-4" style={{ color: "rgb(129,90,53)", fontStyle: "italic" }}>
          Create an Account
        </h2>

        <form>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="regName" className="form-label fw-bold">Full Name</label>
              <input type="text" className="form-control" id="regName" required />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="regEmail" className="form-label fw-bold">Email</label>
              <input type="email" className="form-control" id="regEmail" required />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="phone" className="form-label fw-bold">Phone Number</label>
              <input type="tel" className="form-control" id="phone" required />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="gender" className="form-label fw-bold">Gender</label>
              <select id="gender" className="form-select" required>
                <option value="">Select Gender</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="password" className="form-label fw-bold">Password</label>
              <input type="password" className="form-control" id="password" required />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="confirmPassword" className="form-label fw-bold">Confirm Password</label>
              <input type="password" className="form-control" id="confirmPassword" required />
            </div>
          </div>

          <div className="text-center mt-4">
            <button className="btn btn-lg text-white" style={{ backgroundColor: "rgb(129,90,53)" }}>
              Register
            </button>
          </div>
        </form>
      </div>

      {/* LOGIN FORM */}
      <div className="container my-5 p-5 rounded-4 shadow" style={{ backgroundColor: "beige" }}>
        <h2 className="text-center mb-4" style={{ color: "rgb(129,90,53)", fontStyle: "italic" }}>
          Already Have Account
        </h2>

        <form>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="loginEmail" className="form-label fw-bold">Email</label>
              <input type="email" className="form-control" id="loginEmail" required />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="loginPassword" className="form-label fw-bold">Password</label>
              <input type="password" className="form-control" id="loginPassword" required />
            </div>
          </div>

          <div className="text-center mt-4">
            <button className="btn btn-lg text-white" style={{ backgroundColor: "rgb(129,90,53)" }}>
              Login
            </button>
          </div>
        </form>
      </div>

    </div>
  )
}
