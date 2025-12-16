import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "../Signup/Signup.css"

function Signup() {
  const [successMessage, setSuccessMessage] = useState("")
  const navigate = useNavigate()

  function reg() {
    const Name = document.getElementById("name").value;
    localStorage.setItem("Name", Name);

    const Email = document.getElementById("email").value;
    localStorage.setItem("Email", Email);

    const Password = document.getElementById("password").value;
    localStorage.setItem("Password", Password);

    
    setSuccessMessage("Signup successful! Redirecting to login...")

   
    setTimeout(() => {
      navigate("/login")
    }, 2000)
  }

  return (
    <div className="container-fluid first-container">
      <div className="login-box col-sm-12">
        <img
          className='signup-box-logo'
          src='https://images.seeklogo.com/logo-png/61/2/glossier-icon-logo-png_seeklogo-618085.png'
          width="100px"
          alt="Logo"
        />
        <h1 className='text-logo text-dark'>Glimpze</h1>
        <h1 className='login-text'>Sign up</h1>
        <form className='form' onSubmit={(e) => { e.preventDefault(); reg(); }}>

          <div className="mb-3">
            <input type="text" className="form-control" id="name" placeholder="Enter your Name" required />
          </div>
          <div className="mb-3">
            <input type="email" className="form-control" id="email" placeholder="Enter your Email" required />
          </div>
          <div className="mb-3">
            <input type="password" className="form-control" id="password" placeholder="Enter your password" required />
          </div>

          <div className="d-grid">
            <button type="submit" className="login-button btn btn-dark">Sign up</button>

            <div className="form-check mt-3 mb-3">
              <input type="checkbox" className="form-check-input" id="rememberMe" />
              <label className="form-check-label">Remember Me</label>
            </div>

            <p className='signup-option mt-2'>
              You have an account? <Link to="/login"><span className='signup-text'>Log in</span></Link>
            </p>

            
            {successMessage && (
              <p className="text-success mt-2">{successMessage}</p>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export default Signup
