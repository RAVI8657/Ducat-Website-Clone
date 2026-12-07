import React from 'react'
import { NavLink } from 'react-router-dom'
import { FiShoppingBag } from "react-icons/fi";

function Header() {
  return (
    <div>
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container my-3">
    <img className='image' src= "logo.png" width= "110px" height= "50px" alt='404 not found'/>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <NavLink className="nav-link active" aria-current="page" to="/">Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/cour">Courses</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/place">Placements</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className="nav-link" to="/corporate">Corporate Training</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className="nav-link" to="/register">Registration</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to ="/cont">Contact Us</NavLink>
        </li>
         <li className="nav-item">
            <li><NavLink className="nav-link" to="/login">log in</NavLink></li>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link fw-bold" to="/cart" style={{fontSize: "1.4rem", color: "#f97316"}}><FiShoppingBag /></NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav>
    </div>
  )
}

export default Header
