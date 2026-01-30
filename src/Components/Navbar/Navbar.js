import React from 'react'
import './Navbar.css';
import { NavLink } from 'react-router-dom';
import images from '../Images/logoo2.jpg'
import 'bootstrap/dist/css/bootstrap.min.css';


export default function Navbar() {
  return (
    <div>
      <nav className="navbar navbar-expand-md fixed-top" style={{backgroundColor:" beige"}}>
    <div className="container-fluid">
        <img src={images} alt="Logoooo"  className="rounded-circle me-3"   style={{width:'60px', height:'60px'}}/>

        <a className="navbar-brand fw-bold" href="#" 
           style={{fontStyle: "italic", color:" rgb(129, 90, 53)",fontSize:" 2rem"}}>
           I L A R I A
        </a>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
  <li className="nav-item mx-3">
    <NavLink to="/" className="nav-link">
      HOME
    </NavLink>
  </li>

  <li className="nav-item mx-3">
    <NavLink to="/shop" className="nav-link">
      ABOUT
    </NavLink>
  </li>

  <li className="nav-item mx-3">
    <NavLink to="/register" className="nav-link">
      REGISTER
    </NavLink>
  </li>

  <li className="nav-item mx-3">
    <NavLink to="/review" className="nav-link">
      REVIEW
    </NavLink>
  </li>

  <li className="nav-item mx-3">
    <NavLink to="/contact" className="nav-link">
      CONTACT US
    </NavLink>
  </li>
</ul>

        </div>
    </div>
</nav>
    </div>
  )
}



{/* <div className="collapse navbar-collapse" id="navbarNav"> 
  <ul className="navbar-nav ms-auto">
   <li className="nav-item"> 
   <NavLink to="/" style={({ isActive }) => ({color:isActive ? "gold" : "black" })} > HOME </NavLink> </li> 
    <li className="nav-item">
     <NavLink to="/shop" style={({ isActive }) => ({color:isActive ? "white" : "black" })} > ABOUT </NavLink> </li>
      <li className="nav-item">
       <NavLink to="/register" style={({ isActive }) => ({color:isActive ? "white" : "black" })} > REGISTER </NavLink> </li> 
       <li className="nav-item"> 
       <NavLink to="/review" style={({ isActive }) => ({color:isActive ? "white" : "black" })} > REVIEW </NavLink> </li>
        <li className="nav-item"> 
        <NavLink to="/contact" style={({ isActive }) => ({color:isActive ? "white" : "black" })} > CONTACT US </NavLink> </li>
         </ul> </div> </div> </nav> </div> */}